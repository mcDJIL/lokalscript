'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface Category {
  id: number;
  name: string;
  slug: string;
  icon: string | null;
}

interface HeroSectionProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const HeroSection = ({ selectedCategory, onCategoryChange }: HeroSectionProps) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories?type=culture');
        const data = await response.json();
        if (data.success) {
          setCategories(data.data);
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Floating particles
  const particles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
  }));

  return (
    <section className="w-full bg-gradient-to-br from-[#FFF9F0] via-white to-[#FFF5E6] pt-8 sm:pt-12 lg:pt-16 pb-8 sm:pb-12 lg:pb-16 relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-[#E2725B]/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#F5F5DC]/50 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1.5 h-1.5 bg-[#E2725B] rounded-full"
            style={{ top: particle.top, left: particle.left }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-8 sm:mb-12 lg:mb-16">
          {/* Animated Badge */}
          <motion.div
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#E2725B]/20 mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05, borderColor: 'rgba(226, 114, 91, 0.4)' }}
          >
            <motion.div
              className="w-2 h-2 bg-[#E2725B] rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-xs sm:text-sm font-semibold text-[#111218]">
              Eksplorasi Budaya Nusantara
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-extrabold leading-tight tracking-[-3px] text-[#111218] mb-4 sm:mb-6 max-w-4xl"
          >
            <motion.span
              className="inline-block"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{
                backgroundImage: 'linear-gradient(90deg, #111218 0%, #E2725B 50%, #111218 100%)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Jelajahi Kekayaan
            </motion.span>{' '}
            <br />
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Budaya Indonesia
            </motion.span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="text-base sm:text-lg lg:text-xl font-normal leading-7 text-[#616889] max-w-2xl"
          >
            Temukan keragaman budaya yang luar biasa dari seluruh nusantara, dari tarian
            tradisional hingga kuliner yang melegenda.
          </motion.p>

          {/* Decorative Elements */}
          <motion.div
            className="flex gap-8 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.div
              className="flex flex-col items-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className="text-3xl font-bold text-[#E2725B]"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                1000+
              </motion.div>
              <span className="text-sm text-[#616889]">Budaya</span>
            </motion.div>
            <motion.div
              className="flex flex-col items-center"
              whileHover={{ scale: 1.1 }}
            >
              <motion.div
                className="text-3xl font-bold text-[#E2725B]"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, delay: 0.5 }}
              >
                34
              </motion.div>
              <span className="text-sm text-[#616889]">Provinsi</span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(226, 114, 91, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onCategoryChange('')}
            className={`relative overflow-hidden px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm font-medium sm:font-bold leading-5 transition-all whitespace-nowrap ${
              selectedCategory === ''
                ? 'bg-gradient-to-r from-[#E2725B] to-[#D96652] text-white shadow-lg'
                : 'bg-white text-[#111218] border border-[#F5F5DC] hover:border-[#E2725B]/30'
            }`}
          >
            {selectedCategory === '' && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
                animate={{ x: ['-200%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
            )}
            <span className="relative z-10">Semua</span>
          </motion.button>
          
          {!loading && categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.6 + (index + 1) * 0.05 }}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(226, 114, 91, 0.2)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onCategoryChange(category.slug)}
              className={`relative overflow-hidden px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm font-medium sm:font-bold leading-5 transition-all whitespace-nowrap ${
                selectedCategory === category.slug
                  ? 'bg-gradient-to-r from-[#E2725B] to-[#D96652] text-white shadow-lg'
                  : 'bg-white text-[#111218] border border-[#F5F5DC] hover:border-[#E2725B]/30'
              }`}
            >
              {selectedCategory === category.slug && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
                  animate={{ x: ['-200%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              )}
              <span className="relative z-10">
                {category.icon && <span className="mr-1">{category.icon}</span>}
                {category.name}
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
