'use client';

import { motion } from 'framer-motion';

// Floating particles animation
const FloatingParticles = () => {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    duration: Math.random() * 18 + 12,
    delay: Math.random() * 5,
    x: Math.random() * 100,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-[#3D3B8E]/10"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: '-10%',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(particle.id) * 35, 0],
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

const HeroSection = () => {
  return (
    <section className="relative w-full bg-[url('/assets/img/hero-kuis.png')] bg-cover bg-center bg-[rgba(0,108,132,0.05)] py-12 sm:py-16 lg:py-20 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-white/80 h-[310px] [450px]:h-[300px] sm:h-[400px]"
        animate={{
          background: [
            'rgba(255, 255, 255, 0.8)',
            'rgba(240, 239, 252, 0.85)',
            'rgba(255, 255, 255, 0.8)',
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

      {/* Gradient Orbs */}
      <motion.div
        className="absolute top-10 right-10 w-64 h-64 rounded-full bg-[#3D3B8E]/10 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-[896px] mx-auto text-center"
        >
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <motion.span
              className="relative px-3 py-1 rounded-full bg-[#3D3B8E] text-white text-xs font-bold overflow-hidden"
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(61, 59, 142, 0)',
                  '0 0 0 10px rgba(61, 59, 142, 0)',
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
              <span className="relative z-10">🎮 Kuis Seru</span>
            </motion.span>
          </motion.div>

          {/* Title with Gradient Text */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight lg:leading-[48px] tracking-[-1.2px] mb-4"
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
                backgroundImage: 'linear-gradient(90deg, #1A1A1A, #3D3B8E, #F4B400, #1A1A1A)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Kuis Budaya Interaktif
            </motion.span>
          </motion.h1>
          
          {/* Description with Icon Animation */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base font-semibold sm:text-lg leading-relaxed sm:leading-8 text-[#4B5563] flex items-center justify-center gap-2 flex-wrap"
          >
            <motion.span
              animate={{
                rotate: [0, 15, -15, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              🎯
            </motion.span>
            Uji pengetahuanmu tentang kekayaan budaya Indonesia. Pilih kuis di bawah ini dan mulailah petualanganmu!
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
