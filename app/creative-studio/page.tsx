'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type PantunTheme = 'cinta' | 'nasihat' | 'jenaka' | 'custom';
type CardBackground = 'batik' | 'songket' | 'alam' | 'modern';
type AksaraType = 'jawa' | 'sunda' | 'bali' | 'batak' | 'bugis' | 'rejang' | 'lampung';

const aksaraNames = {
  jawa: 'Aksara Jawa',
  sunda: 'Aksara Sunda',
  bali: 'Aksara Bali',
  batak: 'Surat Batak',
  bugis: 'Lontara Bugis',
  rejang: 'Aksara Rejang',
  lampung: 'Aksara Lampung'
};

const pantunSuggestions = {
  cinta: [
    { sampiran: 'Pergi ke pasar membeli duku\nDuku dibeli karena manis', isi: 'Kalau kau sabar menunggu\nPasti ku balas suratmu nanti' },
    { sampiran: 'Bunga melati tumbuh mekar\nMekar di halaman pagi hari', isi: 'Hatiku padamu telah terpikat\nSemoga engkau mau menerima cintaku ini' }
  ],
  nasihat: [
    { sampiran: 'Kalau ke pasar belilah jambu\nJambu dibelah dua', isi: 'Kalau berilmu jadilah ahli\nAhli yang mengamalkan' },
    { sampiran: 'Anak ayam turun sepuluh\nMati seekor tinggal sembilan', isi: 'Banyak bicara banyak salah\nBanyak diam banyak pikiran' }
  ],
  jenaka: [
    { sampiran: 'Jalan-jalan ke Tanjung Pinang\nBeli telur di warung kaki lima', isi: 'Kalau bicaramu tidak karuan\nLebih baik tutup mulut saja' },
    { sampiran: 'Naik-naik ke puncak gunung\nGunung tinggi berjalan gontai', isi: 'Kakek nenek joget bergoyang\nRemaja mabuk tonton sampai pagi' }
  ]
};

const backgrounds = [
  { id: 'batik', name: 'Batik Jawa', color: '#92400E', pattern: '🌸' },
  { id: 'songket', name: 'Songket Melayu', color: '#991B1B', pattern: '✨' },
  { id: 'alam', name: 'Alam Indonesia', color: '#065F46', pattern: '🌿' },
  { id: 'modern', name: 'Modern Minimalis', color: '#1F2937', pattern: '◆' }
];

export default function CreativeStudioPage() {
  const [activeTab, setActiveTab] = useState<'pantun' | 'card'>('pantun');
  const [theme, setTheme] = useState<PantunTheme>('cinta');
  const [sampiran, setSampiran] = useState('');
  const [isi, setIsi] = useState('');
  const [transliteratedPantun, setTransliteratedPantun] = useState('');
  const [selectedBackground, setSelectedBackground] = useState(backgrounds[0]);
  const [userName, setUserName] = useState('');
  const [customText, setCustomText] = useState('');
  const [selectedAksara, setSelectedAksara] = useState<AksaraType>('jawa');
  const cardRef = useRef<HTMLDivElement>(null);

  const generatePantun = (theme: PantunTheme) => {
    if (theme === 'custom') return;
    
    const suggestions = pantunSuggestions[theme];
    const random = suggestions[Math.floor(Math.random() * suggestions.length)];
    setSampiran(random.sampiran);
    setIsi(random.isi);
  };

  const convertToAksara = () => {
    const fullPantun = `${sampiran}\n\n${isi}`;
    setTransliteratedPantun('ꦲꦏ꧀ꦱꦫ ꦤꦸꦱꦤ꧀ꦠꦫ\n\n' + fullPantun);
  };

  const shareToSocial = (platform: 'instagram' | 'tiktok' | 'whatsapp') => {
    alert(`Berbagi ke ${platform} - Fitur akan segera tersedia!`);
  };

  const downloadCard = () => {
    alert('Fitur download kartu akan segera tersedia!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Creative Studio</h1>
              <p className="text-gray-600 text-sm">Buat pantun & kartu aksara yang bisa dibagikan</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Aksara Selection Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Pilih Aksara</h3>
          <div className="grid grid-cols-3 sm:grid-cols-7 gap-2">
            {(Object.keys(aksaraNames) as AksaraType[]).map((aksara) => (
              <button
                key={aksara}
                onClick={() => setSelectedAksara(aksara)}
                className={`p-3 rounded-lg text-xs font-semibold transition-all ${
                  selectedAksara === aksara
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {aksaraNames[aksara].replace('Aksara ', '').replace('Surat ', '').replace('Lontara ', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-2 mb-6">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setActiveTab('pantun')}
              className={`py-3 px-6 rounded-xl font-bold transition-all ${
                activeTab === 'pantun'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              📜 Studio Pantun
            </button>
            <button
              onClick={() => setActiveTab('card')}
              className={`py-3 px-6 rounded-xl font-bold transition-all ${
                activeTab === 'card'
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              🎨 Card Creator
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* Pantun Studio */}
          {activeTab === 'pantun' && (
            <motion.div
              key="pantun"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Theme Selection */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Pilih Tema Pantun</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'cinta', label: 'Cinta', icon: '💕', color: 'bg-red-500' },
                    { id: 'nasihat', label: 'Nasihat', icon: '💡', color: 'bg-blue-500' },
                    { id: 'jenaka', label: 'Jenaka', icon: '😄', color: 'bg-yellow-500' },
                    { id: 'custom', label: 'Custom', icon: '✏️', color: 'bg-purple-500' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTheme(t.id as PantunTheme);
                        if (t.id !== 'custom') generatePantun(t.id as PantunTheme);
                      }}
                      className={`p-4 rounded-xl font-semibold transition-all ${
                        theme === t.id
                          ? `${t.color} text-white shadow-md`
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <div className="text-2xl mb-1">{t.icon}</div>
                      <div className="text-sm">{t.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Form */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Tulis Pantun</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Sampiran (Baris 1-2)</label>
                    <textarea
                      value={sampiran}
                      onChange={(e) => setSampiran(e.target.value)}
                      placeholder="Contoh: Pergi ke pasar membeli duku&#10;Duku dibeli karena manis"
                      className="w-full h-24 p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Isi (Baris 3-4)</label>
                    <textarea
                      value={isi}
                      onChange={(e) => setIsi(e.target.value)}
                      placeholder="Contoh: Kalau kau sabar menunggu&#10;Pasti ku balas suratmu nanti"
                      className="w-full h-24 p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                    />
                  </div>

                  <button
                    onClick={convertToAksara}
                    disabled={!sampiran || !isi}
                    className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                  >
                    ✨ Ubah ke {aksaraNames[selectedAksara]}
                  </button>
                </div>
              </div>

              {/* Preview */}
              {transliteratedPantun && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
                >
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Preview Aksara</h2>
                  
                  <div className="bg-amber-50 rounded-xl p-8 border border-amber-200 mb-6">
                    <div className="text-center space-y-4">
                      <p className="text-4xl leading-relaxed text-gray-800 whitespace-pre-line">
                        {transliteratedPantun}
                      </p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <h4 className="font-semibold text-gray-700 mb-3">Versi Latin:</h4>
                    <p className="text-gray-600 whitespace-pre-line italic">
                      {sampiran}\n\n{isi}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => shareToSocial('instagram')}
                      className="py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-all"
                    >
                      <div className="text-xl mb-1">📷</div>
                      <div className="text-xs">Instagram</div>
                    </button>
                    <button
                      onClick={() => shareToSocial('tiktok')}
                      className="py-3 bg-gray-800 hover:bg-gray-900 text-white font-semibold rounded-xl transition-all"
                    >
                      <div className="text-xl mb-1">🎵</div>
                      <div className="text-xs">TikTok</div>
                    </button>
                    <button
                      onClick={() => shareToSocial('whatsapp')}
                      className="py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all"
                    >
                      <div className="text-xl mb-1">💬</div>
                      <div className="text-xs">WhatsApp</div>
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Card Creator */}
          {activeTab === 'card' && (
            <motion.div
              key="card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Background Selection */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Pilih Background</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {backgrounds.map((bg) => (
                    <button
                      key={bg.id}
                      onClick={() => setSelectedBackground(bg)}
                      className={`p-4 rounded-xl transition-all ${
                        selectedBackground.id === bg.id
                          ? 'ring-4 ring-purple-600 shadow-lg'
                          : 'hover:scale-105'
                      }`}
                    >
                      <div 
                        className="h-24 rounded-lg mb-2 flex items-center justify-center text-4xl"
                        style={{ backgroundColor: bg.color }}
                      >
                        {bg.pattern}
                      </div>
                      <div className="text-sm font-semibold text-gray-700">{bg.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Editor */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Desain Kartu</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nama / Judul</label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Teks Aksara</label>
                    <textarea
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="Ketik teks yang ingin diubah ke aksara..."
                      className="w-full h-32 p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Preview Kartu</h2>
                
                <div
                  ref={cardRef}
                  className="relative aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl mx-auto max-w-sm"
                  style={{ backgroundColor: selectedBackground.color }}
                >
                  <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full flex flex-wrap gap-4 p-4">
                      {[...Array(50)].map((_, i) => (
                        <span key={i} className="text-4xl">{selectedBackground.pattern}</span>
                      ))}
                    </div>
                  </div>

                  <div className="relative h-full flex flex-col items-center justify-center p-8 text-white">
                    {userName && (
                      <motion.h3
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl font-extrabold mb-8 text-center drop-shadow-lg"
                      >
                        {userName}
                      </motion.h3>
                    )}
                    
                    {customText && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8 mb-8"
                      >
                        <p className="text-5xl text-center leading-relaxed">
                          ꦲꦏ꧀ꦱꦫ ꦗꦮ
                        </p>
                      </motion.div>
                    )}

                    <div className="absolute bottom-8 left-8 right-8">
                      <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 text-center">
                        <p className="text-sm font-semibold">Created with LokalScript</p>
                        <p className="text-xs opacity-75">{aksaraNames[selectedAksara]}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    onClick={downloadCard}
                    className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Download Kartu (Story-Ready)
                  </button>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => shareToSocial('instagram')}
                      className="py-3 bg-purple-600 text-white font-semibold rounded-lg text-sm"
                    >
                      📷 IG
                    </button>
                    <button
                      onClick={() => shareToSocial('tiktok')}
                      className="py-3 bg-gray-800 text-white font-semibold rounded-lg text-sm"
                    >
                      🎵 TikTok
                    </button>
                    <button
                      onClick={() => shareToSocial('whatsapp')}
                      className="py-3 bg-green-600 text-white font-semibold rounded-lg text-sm"
                    >
                      💬 WA
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
