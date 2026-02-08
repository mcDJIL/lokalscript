'use client';

import { motion } from 'framer-motion';

// Floating particles animation
const FloatingParticles = () => {
  const particles = Array.from({ length: 18 }, (_, i) => ({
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
          className="absolute rounded-full bg-[#13ECEC]/15"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: '-10%',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(particle.id) * 35, 0],
            opacity: [0, 0.7, 0],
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
    <section className="relative w-full px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-0 overflow-hidden">
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#E8FFFE] via-white to-[#F0F9FF]"
        animate={{
          background: [
            'linear-gradient(to bottom right, #E8FFFE, #FFFFFF, #F0F9FF)',
            'linear-gradient(to bottom right, #F0F9FF, #E8FFFE, #FFFFFF)',
            'linear-gradient(to bottom right, #E8FFFE, #FFFFFF, #F0F9FF)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Gradient Orbs */}
      <motion.div
        className="absolute top-5 right-10 w-72 h-72 rounded-full bg-[#13ECEC]/10 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-5 left-10 w-64 h-64 rounded-full bg-[#0FD94F]/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* Map Icon Pattern */}
      <div className="absolute inset-0 opacity-5 pb-5">
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, #13ECEC 2px, transparent 2px),
                              radial-gradient(circle at 75% 75%, #0FD94F 2px, transparent 2px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto pb-16">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-4"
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
            <span className="relative z-10">🗺️ Eksplorasi Indonesia</span>
          </motion.span>
        </motion.div>

        {/* Title with Gradient Text */}
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="text-[28px] sm:text-[32px] lg:text-[36px] font-extrabold leading-[35px] sm:leading-[40px] lg:leading-[45px] tracking-[-1.188px] mb-3 sm:mb-4"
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
              backgroundImage: 'linear-gradient(90deg, #333333, #13ECEC, #0FD94F, #333333)',
              backgroundSize: '200% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Jelajahi Peta Budaya Lokallens
          </motion.span>
        </motion.h1>

        {/* Description with Animation */}
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="text-sm sm:text-base font-normal leading-6 text-[#618989] max-w-[569px] flex items-center gap-2"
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
            📍
          </motion.span>
          Temukan dan pelajari keragaman budaya yang tersebar di seluruh Indonesia.
        </motion.p>
      </div>
    </section>
  );
};

export default HeroSection;
