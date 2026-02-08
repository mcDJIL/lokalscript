'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

const AksaraLearningSection = () => {
  const aksaraList = [
    {
      id: 1,
      name: "Aksara Jawa",
      region: "Jawa Tengah & Jawa Timur",
      description: "Aksara tradisional Jawa dengan bentuk lengkung yang khas, digunakan untuk menulis bahasa Jawa.",
      image: "/assets/img/aksara-jawa.png",
      difficulty: "Menengah",
      lessons: 24,
      gradient: "from-amber-500 to-orange-600"
    },
    {
      id: 2,
      name: "Aksara Sunda",
      region: "Jawa Barat",
      description: "Sistem tulisan tradisional Sunda yang elegan dengan karakter unik khas budaya Sunda.",
      image: "/assets/img/aksara-sunda.png",
      difficulty: "Mudah",
      lessons: 18,
      gradient: "from-green-500 to-emerald-600"
    },
    {
      id: 3,
      name: "Aksara Bali",
      region: "Bali",
      description: "Aksara indah dari Pulau Dewata, sering digunakan dalam upacara adat dan prasasti kuno.",
      image: "/assets/img/aksara-bali.png",
      difficulty: "Menengah",
      lessons: 22,
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      id: 4,
      name: "Aksara Batak",
      region: "Sumatera Utara",
      description: "Aksara geometris khas Batak dengan bentuk yang unik dan penuh makna filosofis.",
      image: "/assets/img/aksara-batak.png",
      difficulty: "Sulit",
      lessons: 20,
      gradient: "from-red-500 to-pink-600"
    },
    {
      id: 5,
      name: "Aksara Bugis",
      region: "Sulawesi Selatan",
      description: "Tulisan lontara yang digunakan oleh masyarakat Bugis dengan bentuk yang artistik.",
      image: "/assets/img/aksara-bugis.png",
      difficulty: "Menengah",
      lessons: 19,
      gradient: "from-purple-500 to-violet-600"
    },
    {
      id: 6,
      name: "Aksara Rejang",
      region: "Bengkulu",
      description: "Aksara kuno dari tanah Rejang dengan bentuk sederhana namun sarat makna.",
      image: "/assets/img/aksara-rejang.png",
      difficulty: "Mudah",
      lessons: 16,
      gradient: "from-teal-500 to-cyan-600"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Mudah":
        return "bg-green-100 text-green-700 border-green-300";
      case "Menengah":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "Sulit":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      },
    },
  };

  return (
    <section className="w-full mt-12 sm:mt-16 lg:mt-[88px] pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="flex flex-col items-center max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-3 sm:gap-4 mb-8 sm:mb-12 lg:mb-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#13EC5B]/10 to-emerald-500/10 border border-[#13EC5B]/30"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="w-2 h-2 bg-[#13EC5B] rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-sm font-semibold text-[#13EC5B]">
              Pembelajaran Interaktif
            </span>
          </motion.div>

          <motion.h2
            className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold leading-tight tracking-tight text-[#1A1A1A] text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Kenali Ragam Aksara Nusantara
          </motion.h2>
          
          <motion.p
            className="text-base sm:text-lg font-normal leading-relaxed text-[#4B5563] text-center max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Mulai perjalanan belajar Anda dengan berbagai aksara tradisional Indonesia. 
            Setiap aksara memiliki keunikan dan cerita tersendiri yang menunggu untuk dipelajari.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full"
        >
          {aksaraList.map((aksara, index) => (
            <motion.div
              key={aksara.id}
              variants={cardVariants}
              whileHover={{ 
                y: -12, 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <Link
                href={`/belajar-aksara/${aksara.name.toLowerCase().replace(' ', '-')}`}
                className="flex flex-col rounded-3xl border-2 border-[#E5E7EB] bg-white hover:border-[#13EC5B]/50 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-2xl h-full"
              >
                {/* Header with Gradient */}
                <div className={`relative h-48 bg-gradient-to-br ${aksara.gradient} overflow-hidden`}>
                  <motion.div
                    className="absolute inset-0 bg-black/20"
                    whileHover={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.4 }}
                      className="text-white text-7xl font-bold opacity-30 group-hover:opacity-50 transition-opacity"
                    >
                      ᬅ
                    </motion.div>
                  </div>
                  
                  {/* Difficulty Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getDifficultyColor(aksara.difficulty)} backdrop-blur-sm`}>
                      {aksara.difficulty}
                    </span>
                  </div>

                  {/* Lessons Count */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#FFB800"/>
                    </svg>
                    <span className="text-xs font-bold text-gray-700">{aksara.lessons} Pelajaran</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col p-6 gap-3 flex-1">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-bold leading-tight text-[#1A1A1A] group-hover:text-[#13EC5B] transition-colors">
                      {aksara.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="#13EC5B"/>
                      </svg>
                      <span className="font-medium">{aksara.region}</span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#4B5563] line-clamp-3">
                    {aksara.description}
                  </p>

                  {/* CTA Button */}
                  <motion.div
                    className="mt-auto pt-4 flex items-center gap-2 text-[#13EC5B] font-semibold group-hover:gap-3 transition-all"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-sm">Mulai Belajar</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-12 lg:mt-16"
        >
          <Link
            href="/belajar-aksara"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#13EC5B] to-[#0FD94F] text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group"
          >
            <span>Lihat Semua Aksara</span>
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="group-hover:translate-x-1 transition-transform"
            >
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </motion.svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AksaraLearningSection;
