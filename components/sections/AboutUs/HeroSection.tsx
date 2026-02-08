"use client";

import { motion } from "framer-motion";

// Floating particles animation
const FloatingParticles = () => {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
    x: Math.random() * 100,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/20 backdrop-blur-sm"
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

const HeroSection = () => {
  return (
    <section 
      className="relative w-full h-[603px] flex items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, rgba(74, 44, 42, 0.40) 0%, rgba(74, 44, 42, 0.7) 100%), url('/assets/img/tentang-kami/baju-adat-bali.jpg') lightgray 0px -502.5px / 100% 266.667% no-repeat",
        backgroundSize: 'cover',
        backgroundPosition: 'top',
      }}
    >
      <FloatingParticles />
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"
        animate={{ opacity: [0.6, 0.8, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="relative z-10 max-w-[768px] px-4 sm:px-6 flex flex-col items-center justify-center gap-[18px] text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <motion.span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-bold" animate={{ boxShadow: ['0 0 0 0 rgba(255, 255, 255, 0)', '0 0 0 10px rgba(255, 255, 255, 0)'] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}>
            <motion.span animate={{ rotate: [0, 20, -20, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>🏛️</motion.span>
            Tentang Kami
          </motion.span>
        </motion.div>
        <motion.h1 
          className="text-white text-4xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.25] tracking-[-1.98px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <motion.span animate={{ textShadow: ['0 0 20px rgba(255,255,255,0.5)', '0 0 40px rgba(255,255,255,0.8)', '0 0 20px rgba(255,255,255,0.5)'] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
            Mengenal Kembali Akar
            <br />
            Budaya Kita
          </motion.span>
        </motion.h1>
        <motion.p 
          className="text-white/90 text-base sm:text-lg font-normal leading-[27px] max-w-[765px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          Lokallens adalah sebuah gerakan untuk mendokumentasikan, mempelajari, dan merayakan
          <br className="hidden sm:inline" />
          kembali kekayaan budaya Indonesia yang tak ternilai.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default HeroSection;
