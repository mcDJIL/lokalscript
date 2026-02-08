'use client';

import { motion } from 'framer-motion';

// Floating particles animation
const FloatingParticles = () => {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    x: Math.random() * 100,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-[#D49B16]/10"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: '-10%',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(particle.id) * 30, 0],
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
    <section className="relative w-full bg-gradient-to-br from-[#FFF8E7] via-white to-[#FFF8E7] overflow-hidden">
      {/* Floating Particles */}
      <FloatingParticles />

      {/* Animated Background Pattern */}
      <motion.div
        className="absolute inset-0 opacity-5"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #D49B16 0px, #D49B16 10px, transparent 10px, transparent 20px)`,
          backgroundSize: '200% 200%',
        }}
      />

      {/* Gradient Orbs */}
      <motion.div
        className="absolute top-10 left-10 w-64 h-64 rounded-full bg-[#D49B16]/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#E57373]/10 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-6 sm:py-10 lg:py-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-2 text-center sm:text-left"
          >
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-2"
            >
              <motion.span
                className="relative px-3 py-1 rounded-full bg-[#E57373] text-white text-xs font-bold overflow-hidden"
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(229, 115, 115, 0)',
                    '0 0 0 10px rgba(229, 115, 115, 0)',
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
                <span className="relative z-10">🚨 Perlu Perhatian</span>
              </motion.span>
            </motion.div>

            {/* Title with Gradient Animation */}
            <motion.h1 
              className="relative text-[#1A1A1A] font-black text-2xl sm:text-3xl lg:text-4xl leading-snug tracking-[-1.188px]"
              animate={{
                textShadow: [
                  '0 0 20px rgba(212, 155, 22, 0)',
                  '0 0 20px rgba(212, 155, 22, 0.2)',
                  '0 0 20px rgba(212, 155, 22, 0)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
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
                  backgroundImage: 'linear-gradient(90deg, #1A1A1A, #D49B16, #1A1A1A)',
                  backgroundSize: '200% 100%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Laporan Budaya Terancam
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-[#887D63] font-normal text-sm sm:text-base leading-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Tinjau dan kelola laporan mengenai budaya yang membutuhkan perhatian.
            </motion.p>
          </motion.div>

          {/* Enhanced CTA Button */}
          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="/budaya-terancam/lapor"
            className="group/btn relative"
          >
            <motion.div
              className="relative flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-[#D49B16] overflow-hidden shadow-lg whitespace-nowrap"
              animate={{
                boxShadow: [
                  '0 4px 6px rgba(212, 155, 22, 0.1)',
                  '0 8px 16px rgba(212, 155, 22, 0.3)',
                  '0 4px 6px rgba(212, 155, 22, 0.1)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                animate={{
                  x: ['-200%', '200%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              <motion.svg 
                width="20" 
                height="24" 
                viewBox="0 0 20 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="relative z-10"
                animate={{
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <path d="M9.16663 12.833H4.16663V11.1663H9.16663V6.16634H10.8333V11.1663H15.8333V12.833H10.8333V17.833H9.16663V12.833Z" fill="#1A1A1A"/>
              </motion.svg>
              <span className="relative z-10 text-[#1A1A1A] text-sm sm:text-base font-bold leading-6">
                Kirim Laporan Baru
              </span>
            </motion.div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
