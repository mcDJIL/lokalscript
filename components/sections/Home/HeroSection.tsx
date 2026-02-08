'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';

const HeroSection = () => {
  const [cultureCount, setCultureCount] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const controls = useAnimation();

  const heroImages = [
    '/assets/img/hero.png',
    '/assets/img/hero.png',
    '/assets/img/hero.png', 
  ];

  useEffect(() => {
    fetchCultureCount();
    
    // Auto-change hero image every 5 seconds
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    controls.start({
      opacity: [0.8, 1],
      scale: [1, 1.05, 1],
      transition: { duration: 0.8 }
    });
  }, [currentImageIndex, controls]);

  const fetchCultureCount = async () => {
    try {
      const response = await fetch('/api/cultures?limit=1');
      const data = await response.json();
      if (data.success && data.pagination) {
        setCultureCount(data.pagination.total);
      }
    } catch (error) {
      console.error('Error fetching culture count:', error);
    }
  };

  // Floating animation for decorative elements
  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  // Particle-like decorative elements
  const particles = [
    { top: '20%', left: '10%', delay: 0 },
    { top: '60%', left: '15%', delay: 0.5 },
    { top: '30%', right: '10%', delay: 1 },
    { top: '70%', right: '20%', delay: 1.5 },
  ];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-[87px] mt-8 sm:mt-12 lg:mt-[69px] relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, index) => (
          <motion.div
            key={index}
            className="absolute w-2 h-2 bg-[#13EC5B] rounded-full opacity-30"
            style={{ top: particle.top, left: particle.left, right: particle.right }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <motion.div 
        className="w-full h-[400px] sm:h-[500px] lg:h-[523px] max-w-7xl mx-auto rounded-3xl lg:rounded-[48px] relative overflow-hidden shadow-2xl"
        initial={{ opacity: 0, scale: 0.95, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        whileHover={{ scale: 1.02 }}
      >
        {/* Background Image with Animation */}
        <motion.div
          className="absolute inset-0"
          animate={controls}
        >
          <Image
            src={heroImages[currentImageIndex]}
            alt="Indonesian Culture"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Animated Gradient Overlay */}
        <motion.div 
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%)',
              'linear-gradient(135deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.4) 100%)',
              'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%)',
            ]
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        
        {/* Floating decorative patterns */}
        <motion.div
          className="absolute top-10 left-10 w-20 h-20 border-2 border-[#13EC5B] rounded-full opacity-20"
          animate={floatingAnimation}
        />
        <motion.div
          className="absolute bottom-20 right-16 w-16 h-16 border-2 border-white rounded-full opacity-20"
          animate={{
            ...floatingAnimation,
            transition: { ...floatingAnimation.transition, delay: 1 }
          }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-8 lg:px-[249px] gap-3 sm:gap-4 z-10">
          <motion.div 
            className="flex flex-col items-center gap-3 sm:gap-4 w-full max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {/* Animated Badge */}
            <motion.div
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(19,236,91,0.2)] backdrop-blur-md border border-[rgba(19,236,91,0.3)]"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(19,236,91,0.3)' }}
            >
              <motion.div
                className="w-2 h-2 bg-[#13EC5B] rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-xs sm:text-sm font-semibold text-white">
                Powered by AI Technology
              </span>
            </motion.div>

            <motion.h1 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-bold leading-tight lg:leading-[60px] tracking-tight lg:tracking-[-1.584px] text-white text-center max-w-full lg:w-[643px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              <motion.span
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{
                  backgroundImage: 'linear-gradient(90deg, #fff 0%, #13EC5B 50%, #fff 100%)',
                  backgroundSize: '200% 100%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Belajar Aksara Nusantara
              </motion.span>{' '}
              dengan cara Menyenangkan.
            </motion.h1>

            <motion.p 
              className="text-sm sm:text-base font-normal leading-relaxed text-[rgba(255,255,255,0.9)] text-center max-w-full sm:max-w-md lg:w-[555px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
              Pelajari berbagai aksara tradisional Indonesia melalui menulis, mendengar, dan berkreasi dengan teknologi interaktif.
            </motion.p>
          </motion.div>

          <motion.div 
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-4 sm:mt-6 lg:mt-[36px] w-full sm:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          >
            {/* Main CTA Button with Advanced Animation */}
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className='rounded-full'
            >
              <Link href={'/jelajahi'} className="relative flex items-center justify-center px-8 py-3 rounded-full bg-gradient-to-r from-[#13EC5B] to-[#0FD94F] w-full sm:w-auto sm:min-w-[160px] h-12 overflow-hidden group">
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
                  animate={{
                    x: ['-200%', '200%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                
                <motion.span 
                  className="relative z-10 flex items-center gap-2 text-base font-bold leading-6 tracking-[0.24px] text-[#111813]"
                  whileHover={{ x: -5 }}
                >
                  Mulai Belajar
                  <motion.svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="group-hover:translate-x-1 transition-transform"
                    whileHover={{ x: 5 }}
                  >
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </motion.svg>
                </motion.span>
              </Link>
            </motion.div>

            {/* Culture Count Badge with Animation */}
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(0,0,0,0.4)] backdrop-blur-md border border-[rgba(255,255,255,0.2)]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: 'rgba(0,0,0,0.5)',
                borderColor: 'rgba(19,236,91,0.5)'
              }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="#13EC5B" strokeWidth="2" strokeDasharray="4 4"/>
                </svg>
              </motion.div>
              <span className="text-sm font-medium leading-[21px] text-[rgba(255,255,255,0.9)]">
                Aksara Tersedia:
              </span>
              <motion.span 
                className="text-sm font-bold leading-[17.5px] text-[#13EC5B]"
                animate={{ 
                  scale: [1, 1.2, 1],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                {cultureCount > 1000 ? `+${cultureCount.toLocaleString()}` : '+1200'}
              </motion.span>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-xs text-white/70">Scroll untuk lebih banyak</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white/70">
                <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
