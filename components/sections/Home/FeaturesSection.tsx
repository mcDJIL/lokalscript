'use client';

import { motion } from 'framer-motion';

const FeaturesSection = () => {
  const features = [
    {
      icon: (
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 37V7H30V37H6ZM9 34H27V10H9V34ZM12 31H24V28H12V31ZM12 25H24V13H12V25ZM15 22V16H21V22H15Z" fill="#13EC5B"/>
        </svg>
      ),
      title: "Menulis Aksara",
      description: "Belajar menulis berbagai aksara tradisional Indonesia seperti Jawa, Sunda, Bali, dan Batak dengan panduan interaktif."
    },
    {
      icon: (
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.5 34V31C13.975 30.625 11.9063 29.4937 10.2938 27.6062C8.68125 25.7187 7.875 23.5 7.875 21C7.875 20.675 7.89375 20.3625 7.93125 20.0625C7.96875 19.7625 8.025 19.475 8.1 19.2L3.45 14.55L5.55 12.45L32.55 39.45L30.45 41.55L24 35.1V34H16.5ZM18 28.5C18.625 28.5 19.1563 28.2812 19.5938 27.8437C20.0312 27.4062 20.25 26.875 20.25 26.25C20.25 25.625 20.0312 25.0938 19.5938 24.6562C19.1563 24.2188 18.625 24 18 24C17.375 24 16.8438 24.2188 16.4063 24.6562C15.9687 25.0938 15.75 25.625 15.75 26.25C15.75 26.875 15.9687 27.4062 16.4063 27.8437C16.8438 28.2812 17.375 28.5 18 28.5ZM10.875 21C10.875 21.875 11.0438 22.7 11.3813 23.475C11.7188 24.25 12.175 24.95 12.75 25.575L24.45 13.875C23.825 13.3 23.125 12.8438 22.35 12.5063C21.575 12.1688 20.75 12 19.875 12C17.425 12 15.3563 12.8688 13.6688 14.6062C11.9812 16.3437 11.0875 18.475 10.875 21ZM28.125 25.2V21C28.125 18.5 27.2563 16.375 25.5188 14.625C23.7812 12.875 21.65 12 19.125 12C18.875 12 18.6375 12.0125 18.4125 12.0375C18.1875 12.0625 17.9625 12.1 17.7375 12.15L28.125 22.5375V25.2Z" fill="#13EC5B"/>
        </svg>
      ),
      title: "Mendengarkan Pelafalan",
      description: "Dengarkan cara pelafalan yang benar dari setiap aksara untuk memahami pengucapan yang tepat."
    },
    {
      icon: (
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 34V31H27V34H9ZM9 28V25H27V28H9ZM9 22V19H27V22H9ZM9 16V13H27V16H9ZM6 40C5.175 40 4.46875 39.7062 3.88125 39.1187C3.29375 38.5312 3 37.825 3 37V10C3 9.175 3.29375 8.46875 3.88125 7.88125C4.46875 7.29375 5.175 7 6 7H20.25L33 19.75V37C33 37.825 32.7062 38.5312 32.1188 39.1187C31.5312 39.7062 30.825 40 30 40H6ZM19.5 20.5V10H6V37H30V20.5H19.5Z" fill="#13EC5B"/>
        </svg>
      ),
      title: "Pantun & Puisi Aksara",
      description: "Berkreasi membuat pantun dan puisi menggunakan aksara tradisional dengan bantuan AI."
    },
    {
      icon: (
        <svg width="36" height="44" viewBox="0 0 36 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 14.5V7H10.5V10H6V14.5H3ZM3 37V29.5H6V34H10.5V37H3ZM25.5 37V34H30V29.5H33V37H25.5ZM30 14.5V10H25.5V7H33V14.5H30ZM18 28C16.35 28 14.9375 27.4125 13.7625 26.2375C12.5875 25.0625 12 23.65 12 22C12 20.35 12.5875 18.9375 13.7625 17.7625C14.9375 16.5875 16.35 16 18 16C19.65 16 21.0625 16.5875 22.2375 17.7625C23.4125 18.9375 24 20.35 24 22C24 23.65 23.4125 25.0625 22.2375 26.2375C21.0625 27.4125 19.65 28 18 28Z" fill="#13EC5B"/>
        </svg>
      ),
      title: "Scan Budaya",
      description: "Fitur pendukung untuk memindai objek budaya dan mendapatkan informasi tentang aksara yang terkait."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="w-full mt-12 sm:mt-16 lg:mt-[69px] px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center max-w-6xl mx-auto">
        <motion.h2 
          className="text-xl sm:text-[22px] font-bold leading-tight tracking-[-0.33px] text-[#111813] text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Fitur Pembelajaran Aksara Lengkap
        </motion.h2>
        <motion.p 
          className="text-sm sm:text-base font-normal leading-6 text-[#4B5563] text-center max-w-full sm:max-w-xl lg:w-[717px] mt-3 sm:mt-[17px] px-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Lokallens menyediakan platform pembelajaran interaktif untuk menguasai berbagai aksara
          tradisional Indonesia dengan metode yang menyenangkan dan efektif.
        </motion.p>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 sm:mt-8 lg:mt-[38px] w-full"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="rounded-2xl lg:rounded-[32px] border border-[#E5E7EB] bg-white p-5 sm:p-6 hover:shadow-xl transition-shadow"
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
            >
              <div className="flex flex-col">
                <motion.div 
                  className="w-9 h-11"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-base font-bold leading-5 text-[#111813] mt-2.5">
                  {feature.title}
                </h3>
                <p className="text-sm font-normal leading-[21px] text-[#6B7280] mt-1">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
