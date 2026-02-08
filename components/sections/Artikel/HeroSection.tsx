'use client';

import { useEffect, useState } from 'react';
import Link from "next/link";
import { motion, useAnimation } from 'framer-motion';

interface HighlightArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  featured_image: string;
  read_time: number;
  author: {
    full_name: string;
  };
}

// Floating particles animation
const FloatingParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
    x: Math.random() * 100,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/15 backdrop-blur-sm"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: '-10%',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, Math.sin(particle.id) * 40, 0],
            opacity: [0, 0.5, 0],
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
}

const HeroSection = () => {
  const [article, setArticle] = useState<HighlightArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHighlightArticle();
  }, []);

  const fetchHighlightArticle = async () => {
    try {
      const response = await fetch('/api/articles?highlight=true&limit=1');
      if (response.ok) {
        const data = await response.json();
        if (data.articles && data.articles.length > 0) {
          setArticle(data.articles[0]);
        }
      }
    } catch (error) {
      console.error('Error fetching highlight article:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="w-full mt-6 sm:mt-8 lg:mt-12 mb-10 sm:mb-14 lg:mb-16">
        <div className="relative w-full h-[400px] sm:h-[450px] lg:h-[480px] rounded-xl overflow-hidden bg-gray-200 animate-pulse flex items-center justify-center">
          <div className="text-gray-400">Memuat artikel pilihan...</div>
        </div>
      </section>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <section className="w-full mt-6 sm:mt-8 lg:mt-12 mb-10 sm:mb-14 lg:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full h-[400px] sm:h-[450px] lg:h-[480px] rounded-xl overflow-hidden group shadow-2xl"
      >
        {/* Background Image with Parallax Effect */}
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${article.featured_image}')`,
          }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          whileHover={{ scale: 1.05 }}
        />
        
        {/* Animated Gradient Overlays */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-[#E57373]/95 via-[#D66565]/70 to-transparent"
          animate={{
            opacity: [0.85, 0.95, 0.85],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
          animate={{
            opacity: [0.7, 0.9, 0.7],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />

        {/* Floating Particles */}
        <FloatingParticles />

        {/* Animated Glow Effect */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 30%, rgba(229,115,115,0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 70%, rgba(229,115,115,0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 30%, rgba(229,115,115,0.3) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-end p-6 sm:p-8 lg:p-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-full sm:max-w-[600px] lg:max-w-[672px] flex flex-col gap-4 sm:gap-6 lg:gap-8"
          >
            {/* Badge with Shimmer Effect */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex items-center gap-2"
            >
              <motion.span 
                className="relative px-3 py-1 rounded-full bg-[#E57373] text-white text-xs sm:text-sm font-semibold overflow-hidden"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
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
                <span className="relative z-10">🔥 Artikel Pilihan</span>
              </motion.span>
              <motion.span 
                className="text-white/80 text-sm"
                animate={{
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {article.read_time} menit baca
              </motion.span>
            </motion.div>

            <div className="flex flex-col gap-2 sm:gap-3">
              {/* Title with Gradient Text Animation */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative text-white font-newsreader text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-tight sm:leading-[50px] lg:leading-[60px] tracking-[-1.584px]"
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
                    backgroundImage: 'linear-gradient(90deg, #FFFFFF, #FFE5E5, #FFFFFF)',
                    backgroundSize: '200% 100%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {article.title}
                </motion.span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-white/90 font-noto text-base sm:text-lg leading-relaxed sm:leading-[29.25px] drop-shadow-lg"
              >
                {article.excerpt}
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.6 }}
                className="text-white/70 text-sm mt-2 flex items-center gap-2"
              >
                <motion.span
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  ✍️
                </motion.span>
                Oleh {article.author.full_name}
              </motion.p>
            </div>
            
            {/* CTA Button with Shimmer Effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Link 
                href={`/artikel/${article.slug}`}
                className="group/btn inline-block self-start"
              >
                <motion.div
                  className="relative px-6 py-3 rounded-full bg-[#E57373] overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300 }}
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
                  <span className="relative z-10 text-white font-noto text-base font-bold leading-6 tracking-[0.24px] flex items-center gap-2">
                    Baca Selengkapnya 
                    <motion.span
                      animate={{
                        x: [0, 5, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      →
                    </motion.span>
                  </span>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
