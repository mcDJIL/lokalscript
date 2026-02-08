'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const aksaraScripts = [
  { id: 'jawa', name: 'Jawa', icon: '🇮🇩' },
  { id: 'sunda', name: 'Sunda', icon: '🌿' },
  { id: 'bali', name: 'Bali', icon: '🏝️' },
  { id: 'batak', name: 'Batak', icon: '⛰️' },
  { id: 'bugis', name: 'Bugis', icon: '⛵' },
  { id: 'rejang', name: 'Rejang', icon: '🌄' },
  { id: 'lampung', name: 'Lampung', icon: '🐘' }
];

export default function SmartTransliterasiPage() {
  const [inputText, setInputText] = useState('');
  const [selectedScript, setSelectedScript] = useState(aksaraScripts[0]);
  const [transliteratedText, setTransliteratedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  const transliterateText = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockTransliteration = {
      jawa: 'ꦲꦏ꧀ꦱꦫ ꦗꦮ',
      sunda: 'ᮃᮊ᮪ᮞᮛ ᮞᮥᮔ᮪ᮓ',
      bali: 'ᬅᬓ᭄ᬱᬭ ᬩᬮᬶ',
      batak: 'ᯀᯂ᯲ᯘᯒᯅ ᯅᯖᯂ',
      bugis: 'ᨕᨀ᨞ᨔᨑ ᨅᨘᨁᨗᨔ',
      rejang: 'ꤰꤰ꥓ꤺꤷꥈ ꥈꤾꥁꤰꤸ',
      lampung: 'ꥠꥡꥢꥣ ꥤꥥꥦꥧ'
    };

    setTransliteratedText(mockTransliteration[selectedScript.id as keyof typeof mockTransliteration] || 'ꦲꦏ꧀ꦱꦫ ꦗꦮ');
    setIsTranslating(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(transliteratedText);
    alert('Teks berhasil disalin!');
  };

  const clearAll = () => {
    setInputText('');
    setTransliteratedText('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M7 8h10M7 12h10M7 16h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <path d="M3 5a2 2 0 012-2h6l2 2h6a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Smart Transliterasi</h1>
              <p className="text-gray-600 text-sm">Konversi teks Latin ke aksara tradisional dengan AI</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Script Selection Pills */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
            <h3 className="text-sm font-bold text-gray-700 mb-3">Pilih Aksara Target</h3>
            <div className="flex flex-wrap gap-2">
              {aksaraScripts.map((script) => (
                <button
                  key={script.id}
                  onClick={() => setSelectedScript(script)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                    selectedScript.id === script.id
                      ? 'bg-teal-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-2">{script.icon}</span>
                  {script.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content - Side by Side */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Input Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col h-[600px]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Teks Latin</h2>
                <p className="text-sm text-gray-500">Ketik atau tempel teks di sini</p>
              </div>
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
                {inputText.length} karakter
              </span>
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Contoh: Selamat datang di Indonesia"
              className="flex-1 w-full p-4 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-none transition-colors resize-none text-lg"
            />

            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-gray-500">Coba:</span>
                {['Selamat datang', 'Aku cinta Indonesia', 'Belajar aksara'].map((sample) => (
                  <button
                    key={sample}
                    onClick={() => setInputText(sample)}
                    className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                  >
                    {sample}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={clearAll}
                  className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-xl transition-colors"
                >
                  Hapus Semua
                </button>
                <button
                  onClick={transliterateText}
                  disabled={!inputText.trim() || isTranslating}
                  className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isTranslating ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                      </svg>
                      Proses...
                    </>
                  ) : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" fill="currentColor"/>
                      </svg>
                      Transliterasi
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Output Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col h-[600px]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Aksara {selectedScript.name}</h2>
                <p className="text-sm text-gray-500">Hasil transliterasi</p>
              </div>
              {transliteratedText && (
                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors text-sm flex items-center gap-2"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  Salin
                </button>
              )}
            </div>

            <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
              <AnimatePresence mode="wait">
                {transliteratedText ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center p-8"
                  >
                    <div className="text-7xl mb-6 text-gray-900 leading-relaxed">
                      {transliteratedText}
                    </div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 text-teal-800 rounded-lg">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      <span className="text-sm font-semibold">Berhasil ditransliterasi</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12"
                  >
                    <div className="text-6xl mb-4">📝</div>
                    <p className="text-gray-500 font-medium">Hasil akan muncul di sini</p>
                    <p className="text-gray-400 text-sm mt-2">Ketik teks dan tekan tombol transliterasi</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {transliteratedText && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <div className="flex gap-3">
                  <div className="flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-blue-600">
                      <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-blue-900 text-sm mb-1">Aturan yang diterapkan:</h4>
                    <ul className="text-xs text-blue-800 space-y-1">
                      <li>✓ AI menerapkan sandhangan vokal yang tepat</li>
                      <li>✓ Pasangan untuk konsonan rangkap</li>
                      <li>✓ Pangkon untuk kata tertutup konsonan</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: '🎯', title: 'Akurasi Tinggi', desc: 'AI memahami konteks dan gramatika aksara', color: 'bg-teal-50 border-teal-200' },
            { icon: '⚡', title: 'Super Cepat', desc: 'Hasil instan dalam hitungan detik', color: 'bg-blue-50 border-blue-200' },
            { icon: '📱', title: 'Multi Device', desc: 'Bisa diakses dari mana saja', color: 'bg-purple-50 border-purple-200' }
          ].map((feature, index) => (
            <div key={index} className={`${feature.color} border rounded-xl p-6`}>
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
              <p className="text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
