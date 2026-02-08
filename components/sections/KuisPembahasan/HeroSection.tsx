'use client';

import { motion } from 'framer-motion';

interface HeroSectionProps {
  title: string;
}

const HeroSection = ({ title }: HeroSectionProps) => {
  return (
    <motion.div
      className="relative flex flex-col items-center gap-2 mb-10 sm:mb-12 lg:mb-16 overflow-hidden"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Background Glow */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-[#3D3B8E]/5 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Animated Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative inline-flex items-center gap-2 mb-2"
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
          <span className="relative z-10">📖 Pembahasan</span>
        </motion.span>
      </motion.div>

      {/* Title with Gradient */}
      <motion.h1
        className="relative text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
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
            backgroundImage: 'linear-gradient(90deg, #1A1A1A, #3D3B8E, #1A1A1A)',
            backgroundSize: '200% 100%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Pembahasan Kuis
        </motion.span>
      </motion.h1>

      {/* Description with Icon */}
      <motion.p
        className="relative text-base sm:text-lg text-[#4B5563] text-center flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <motion.span
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          ✨
        </motion.span>
        {title}
      </motion.p>
    </motion.div>
  );
};

export default HeroSection;
