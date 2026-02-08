'use client';

import { motion } from "framer-motion";

// Floating particles animation
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
    x: Math.random() * 100,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-[#13ECEC]/10"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: '-10%',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(particle.id) * 40, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};

export default function HeroSection() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative pt-12 pb-8 lg:pt-16 lg:pb-12 overflow-hidden px-4 sm:px-6 lg:px-20"
    >
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#E8FFFE] via-transparent to-[#E8F7E8]"
        animate={{
          background: [
            'linear-gradient(to bottom right, #E8FFFE, transparent, #E8F7E8)',
            'linear-gradient(to bottom right, #E8F7E8, transparent, #E8FFFE)',
            'linear-gradient(to bottom right, #E8FFFE, transparent, #E8F7E8)',
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Scan Pulse Effect */}
      <motion.div
        className="absolute top-10 right-10 w-48 h-48 rounded-full border-4 border-[#13ECEC]/20"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-64 h-64 rounded-full border-4 border-[#0FD94F]/20"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
      />

      {/* Animated Badge */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative inline-flex items-center gap-2 mb-4"
      >
        <motion.span
          className="relative px-3 py-1 rounded-full bg-[#13ECEC] text-white text-xs font-bold overflow-hidden"
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(19, 236, 236, 0)',
              '0 0 0 10px rgba(19, 236, 236, 0)',
            ],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <span className="relative z-10">📸 Scan AI</span>
        </motion.span>
      </motion.div>

      {/* Title with Scanning Animation */}
      <motion.h1 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="relative text-4xl sm:text-5xl lg:text-[48px] font-extrabold leading-tight tracking-[-2.4px] mb-4"
      >
        <motion.span
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            backgroundImage: 'linear-gradient(90deg, #111818, #13ECEC, #0FD94F, #111818)',
            backgroundSize: '200% 100%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Pindai Objek Budaya
        </motion.span>
        
        {/* Scanning Line Effect */}
        <motion.div
          className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#13ECEC] to-transparent"
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </motion.h1>

      {/* Description with Icon Animation */}
      <motion.p 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="relative text-lg leading-7 text-[#618989] max-w-[595px] flex items-center gap-2"
      >
        <motion.span
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          🔍
        </motion.span>
        Arahkan kamera ke objek budaya dan temukan ceritanya secara instan.
      </motion.p>
    </motion.section>
  );
}
