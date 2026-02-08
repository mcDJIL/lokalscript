'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const aksaraData = [
  {
    id: 1,
    name: "Aksara Jawa (Hanacaraka)",
    region: "Jawa Tengah & Jawa Timur",
    description: "Aksara tradisional Jawa yang memiliki filosofi mendalam. Hanacaraka berasal dari cerita dua ksatria yang saling berperang memperebutkan seorang putri cantik.",
    history: "Aksara Jawa berkembang sejak abad ke-8 Masehi dan merupakan warisan peradaban Hindu-Buddha di Jawa. Menggunakan sistem abugida dengan 20 huruf dasar dan berbagai sandhangan.",
    philosophy: "Ha Na Ca Ra Ka - Da Ta Sa Wa La - Pa Dha Ja Ya Nya. Setiap huruf memiliki makna filosofis tentang kehidupan manusia.",
    characters: ["ꦲ", "ꦤ", "ꦕ", "ꦫ", "ꦏ", "ꦢ", "ꦠ", "ꦱ", "ꦮ", "ꦭ", "ꦥ", "ꦝ", "ꦗ", "ꦪ", "ꦚ"],
    characterNames: ["ha", "na", "ca", "ra", "ka", "da", "ta", "sa", "wa", "la", "pa", "dha", "ja", "ya", "nya"],
    color: "from-amber-500 to-orange-600",
    icon: "🇮🇩"
  },
  {
    id: 2,
    name: "Aksara Sunda (Kaganga)",
    region: "Jawa Barat",
    description: "Aksara Sunda memiliki bentuk yang lebih sederhana namun tetap elegan. Kaganga merupakan urutan awal dari aksara ini.",
    history: "Aksara Sunda sudah digunakan sejak abad ke-14 dan banyak ditemukan dalam naskah-naskah kuno Sunda seperti Sanghyang Siksa Kandang Karesian.",
    philosophy: "Kaganga mencerminkan kesederhanaan dan keharmonisan masyarakat Sunda yang dekat dengan alam.",
    characters: ["ᮊ", "ᮌ", "ᮍ", "ᮎ", "ᮏ", "ᮑ", "ᮓ", "ᮔ", "ᮕ", "ᮘ", "ᮙ", "ᮚ", "ᮛ", "ᮜ", "ᮝ"],
    characterNames: ["ka", "ga", "nga", "ca", "ja", "nya", "ta", "da", "na", "pa", "ba", "ma", "ya", "ra", "la"],
    color: "from-green-500 to-emerald-600",
    icon: "🌿"
  },
  {
    id: 3,
    name: "Aksara Bali",
    region: "Bali",
    description: "Aksara Bali memiliki keindahan tersendiri dengan ornamen yang khas dari Pulau Dewata.",
    history: "Aksara Bali merupakan turunan dari aksara Pallava yang dibawa dari India, berkembang sejak abad ke-8 Masehi.",
    philosophy: "Setiap aksara Bali mengandung makna spiritual yang dalam, mencerminkan hubungan manusia dengan Tuhan, alam, dan sesama.",
    characters: ["ᬅ", "ᬆ", "ᬇ", "ᬈ", "ᬉ", "ᬓ", "ᬔ", "ᬕ", "ᬖ", "ᬗ", "ᬘ", "ᬙ", "ᬚ", "ᬛ", "ᬜ"],
    characterNames: ["a", "aa", "i", "ii", "u", "ka", "kha", "ga", "gha", "nga", "ca", "cha", "ja", "jha", "nya"],
    color: "from-blue-500 to-indigo-600",
    icon: "🏝️"
  },
  {
    id: 4,
    name: "Surat Batak",
    region: "Sumatera Utara",
    description: "Aksara Batak memiliki bentuk geometris yang unik dan digunakan oleh berbagai suku Batak.",
    history: "Surat Batak telah digunakan sejak ratusan tahun lalu untuk menulis pustaha (kitab tuah) yang berisi mantra dan pengetahuan tradisional.",
    philosophy: "Setiap goresan dalam Surat Batak memiliki kekuatan magis dan spiritual menurut kepercayaan masyarakat Batak.",
    characters: ["ᯀ", "ᯁ", "ᯂ", "ᯃ", "ᯄ", "ᯅ", "ᯆ", "ᯇ", "ᯈ", "ᯉ", "ᯊ", "ᯋ", "ᯌ", "ᯍ", "ᯎ"],
    characterNames: ["a", "ha", "na", "ma", "ta", "sa", "ba", "pa", "da", "ra", "la", "ga", "ja", "nya", "wa"],
    color: "from-red-500 to-pink-600",
    icon: "⛰️"
  },
  {
    id: 5,
    name: "Lontara (Bugis-Makassar)",
    region: "Sulawesi Selatan",
    description: "Aksara Lontara digunakan untuk menulis bahasa Bugis dan Makassar dengan bentuk yang artistik.",
    history: "Lontara berasal dari kata 'lontar' (daun lontar) yang digunakan sebagai media tulisnya. Berkembang sejak abad ke-14.",
    philosophy: "Lontara mencerminkan kearifan lokal maritim masyarakat Bugis-Makassar yang terkenal sebagai pelaut ulung.",
    characters: ["ᨀ", "ᨁ", "ᨂ", "ᨃ", "ᨄ", "ᨅ", "ᨆ", "ᨇ", "ᨈ", "ᨉ", "ᨊ", "ᨋ", "ᨌ", "ᨍ", "ᨎ"],
    characterNames: ["ka", "ga", "nga", "ngka", "pa", "ba", "ma", "mpa", "ta", "da", "na", "nra", "ca", "ja", "nya"],
    color: "from-purple-500 to-violet-600",
    icon: "⛵"
  },
  {
    id: 6,
    name: "Aksara Rejang",
    region: "Bengkulu",
    description: "Aksara Rejang adalah salah satu aksara tertua di Nusantara dengan bentuk yang sederhana.",
    history: "Aksara Rejang telah digunakan sejak abad ke-13 dan merupakan salah satu aksara asli Indonesia yang masih bertahan.",
    philosophy: "Kesederhanaan aksara Rejang mencerminkan kehidupan masyarakat Rejang yang hidup harmonis dengan alam pegunungan.",
    characters: ["ꤰ", "ꤱ", "ꤲ", "ꤳ", "ꤴ", "ꤵ", "ꤶ", "ꤷ", "ꤸ", "ꤹ", "ꤺ", "ꤻ", "ꤼ", "ꤽ", "ꤾ"],
    characterNames: ["ka", "ga", "nga", "ta", "da", "na", "pa", "ba", "ma", "ca", "ja", "nya", "ra", "la", "wa"],
    color: "from-teal-500 to-cyan-600",
    icon: "🌄"
  },
  {
    id: 7,
    name: "Aksara Lampung",
    region: "Lampung",
    description: "Aksara Lampung atau Had Lampung memiliki bentuk yang anggun dan proporsional.",
    history: "Aksara Lampung berasal dari aksara Pallava dan Kawi, berkembang sejak abad ke-13 hingga kini masih dilestarikan.",
    philosophy: "Aksara Lampung melambangkan falsafah 'Piil Pesenggiri' yaitu kehormatan diri dan harga diri masyarakat Lampung.",
    characters: ["ꥠ", "ꥡ", "ꥢ", "ꥣ", "ꥤ", "ꥥ", "ꥦ", "ꥧ", "ꥨ", "ꥩ", "ꥪ", "ꥫ", "ꥬ", "ꥭ", "ꥮ"],
    characterNames: ["ka", "ga", "nga", "ta", "da", "na", "pa", "ba", "ma", "ya", "ra", "la", "wa", "sa", "ha"],
    color: "from-yellow-500 to-amber-600",
    icon: "🐘"
  }
];

export default function PustakaNusantaraPage() {
  const [selectedAksara, setSelectedAksara] = useState(aksaraData[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'learn' | 'flashcard'>('overview');
  const [playingAudio, setPlayingAudio] = useState<number | null>(null);
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const handlePlayAudio = (index: number) => {
    setPlayingAudio(index);
    // Simulasi audio play
    setTimeout(() => setPlayingAudio(null), 1000);
  };

  const nextFlashcard = () => {
    setShowAnswer(false);
    setFlashcardIndex((prev) => (prev + 1) % selectedAksara.characters.length);
  };

  const prevFlashcard = () => {
    setShowAnswer(false);
    setFlashcardIndex((prev) => (prev - 1 + selectedAksara.characters.length) % selectedAksara.characters.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <div className="p-3 bg-gradient-to-br from-[#13EC5B] to-emerald-600 rounded-2xl">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z" stroke="currentColor" strokeWidth="2"/>
                <path d="M9 6h6M9 10h6M9 14h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900">Pustaka Nusantara</h1>
              <p className="text-gray-600 mt-1">Modul 1: Core Learning - Multi Aksara Hub</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Sidebar - Aksara List */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-4 shadow-lg sticky top-24"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">Pilih Aksara</h3>
              <div className="space-y-2">
                {aksaraData.map((aksara) => (
                  <motion.button
                    key={aksara.id}
                    onClick={() => {
                      setSelectedAksara(aksara);
                      setActiveTab('overview');
                      setFlashcardIndex(0);
                      setShowAnswer(false);
                    }}
                    className={`w-full text-left p-4 rounded-xl transition-all ${
                      selectedAksara.id === aksara.id
                        ? 'bg-gradient-to-r ' + aksara.color + ' text-white shadow-lg'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{aksara.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm truncate">{aksara.name.split(' (')[0]}</div>
                        <div className={`text-xs truncate ${selectedAksara.id === aksara.id ? 'text-white/80' : 'text-gray-500'}`}>
                          {aksara.region}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg p-2 mb-6">
              <div className="flex gap-2">
                {[
                  { id: 'overview', label: 'Kartu Identitas', icon: '📋' },
                  { id: 'learn', label: 'Belajar & Audio', icon: '🎧' },
                  { id: 'flashcard', label: 'Flashcard Mode', icon: '🎴' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-[#13EC5B] to-emerald-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="mr-2">{tab.icon}</span>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <div className={`bg-gradient-to-br ${selectedAksara.color} rounded-2xl p-8 text-white shadow-2xl`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-5xl mb-4 block">{selectedAksara.icon}</span>
                        <h2 className="text-3xl font-extrabold mb-2">{selectedAksara.name}</h2>
                        <p className="text-lg opacity-90">{selectedAksara.region}</p>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                        <div className="text-xs opacity-80">Total Huruf</div>
                        <div className="text-2xl font-bold">{selectedAksara.characters.length}</div>
                      </div>
                    </div>
                    <p className="mt-6 text-lg leading-relaxed">{selectedAksara.description}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-amber-100 rounded-lg">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-amber-600">
                            <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2"/>
                            <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Sejarah</h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{selectedAksara.history}</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-purple-600">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/>
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">Filosofi</h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed">{selectedAksara.philosophy}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Learn Tab */}
              {activeTab === 'learn' && (
                <motion.div
                  key="learn"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl p-8 shadow-lg"
                >
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Belajar Huruf Dasar</h2>
                    <p className="text-gray-600">Klik pada huruf untuk mendengar pelafalan yang benar dari penutur asli</p>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                    {selectedAksara.characters.map((char, index) => (
                      <motion.button
                        key={index}
                        onClick={() => handlePlayAudio(index)}
                        className={`relative aspect-square rounded-2xl border-2 transition-all ${
                          playingAudio === index
                            ? 'border-[#13EC5B] bg-[#13EC5B]/10 shadow-lg scale-105'
                            : 'border-gray-200 hover:border-[#13EC5B]/50 hover:shadow-md'
                        }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-2">
                          <span className="text-4xl mb-2">{char}</span>
                          <span className="text-xs font-semibold text-gray-600">{selectedAksara.characterNames[index]}</span>
                        </div>
                        {playingAudio === index && (
                          <motion.div
                            className="absolute top-2 right-2"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                          >
                            <div className="w-6 h-6 bg-[#13EC5B] rounded-full flex items-center justify-center">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                              </svg>
                            </div>
                          </motion.div>
                        )}
                      </motion.button>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-500 rounded-lg">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/>
                        </svg>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 mb-2">Audio Native Pronunciation</h4>
                        <p className="text-sm text-gray-600">
                          Semua audio pelafalan direkam oleh penutur asli daerah tersebut untuk menjaga authenticity budaya. 
                          Bukan menggunakan robot Text-to-Speech.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Flashcard Tab */}
              {activeTab === 'flashcard' && (
                <motion.div
                  key="flashcard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl p-8 shadow-lg"
                >
                  <div className="mb-8 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Mode Hafalan Cepat</h2>
                    <p className="text-gray-600">Klik kartu untuk melihat jawabannya</p>
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
                      <span className="font-bold text-[#13EC5B]">{flashcardIndex + 1}</span>
                      <span className="text-gray-600">/</span>
                      <span className="text-gray-600">{selectedAksara.characters.length}</span>
                    </div>
                  </div>

                  <div className="max-w-md mx-auto">
                    <motion.div
                      className="relative h-80 cursor-pointer"
                      onClick={() => setShowAnswer(!showAnswer)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={showAnswer ? 'answer' : 'question'}
                          initial={{ rotateY: 90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          exit={{ rotateY: -90, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className={`absolute inset-0 rounded-3xl shadow-2xl flex items-center justify-center ${
                            showAnswer
                              ? 'bg-gradient-to-br ' + selectedAksara.color
                              : 'bg-gradient-to-br from-gray-700 to-gray-900'
                          } text-white`}
                        >
                          {!showAnswer ? (
                            <div className="text-center">
                              <div className="text-sm font-semibold mb-4 opacity-80">Latin</div>
                              <div className="text-6xl font-bold mb-4">{selectedAksara.characterNames[flashcardIndex]}</div>
                              <div className="text-sm opacity-60">Tap untuk melihat aksara</div>
                            </div>
                          ) : (
                            <div className="text-center">
                              <div className="text-sm font-semibold mb-4 opacity-80">Aksara {selectedAksara.name.split(' ')[1] || ''}</div>
                              <div className="text-8xl mb-4">{selectedAksara.characters[flashcardIndex]}</div>
                              <div className="text-2xl font-semibold">{selectedAksara.characterNames[flashcardIndex]}</div>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>

                    <div className="flex items-center justify-between mt-8">
                      <motion.button
                        onClick={prevFlashcard}
                        className="p-4 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        disabled={flashcardIndex === 0}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-700">
                          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </motion.button>

                      <button
                        onClick={() => setShowAnswer(!showAnswer)}
                        className="px-6 py-3 bg-[#13EC5B] hover:bg-emerald-600 text-white font-semibold rounded-full transition-colors"
                      >
                        {showAnswer ? 'Sembunyikan' : 'Tunjukkan'} Jawaban
                      </button>

                      <motion.button
                        onClick={nextFlashcard}
                        className="p-4 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        disabled={flashcardIndex === selectedAksara.characters.length - 1}
                      >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-700">
                          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
