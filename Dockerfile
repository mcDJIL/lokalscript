# Stage 1: Dependencies
FROM node:20-slim AS deps
WORKDIR /app

RUN apt-get update && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*

COPY package*.json ./
COPY prisma ./prisma/

# KOREKSI: Prisma butuh devDeps untuk generate client, 
# jadi jangan --omit=dev di stage awal ini jika ingin npx prisma generate sukses
RUN npm ci

# Stage 2: Builder
FROM node:20-slim AS builder
WORKDIR /app

RUN apt-get update && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build Next.js application
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production
RUN npm run build

# Stage 3: Runner
FROM node:20-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN apt-get update && apt-get install -y openssl ca-certificates && rm -rf /var/lib/apt/lists/*

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Next.js standalone output memindahkan semua yang dibutuhkan ke folder standalone
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
# Prisma engine butuh file schema di runtime jika kamu pakai manual migrations
COPY --from=builder /app/prisma ./prisma 

RUN chown -R nextjs:nodejs /app

USER nextjs

EXPOSE 9999
ENV PORT=9999
ENV HOSTNAME="0.0.0.0"

# server.js adalah hasil dari output: standalone
CMD ["node", "server.js"]