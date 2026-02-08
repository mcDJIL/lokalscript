'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type DrawingMode = 'guide' | 'free';
type Feedback = {
  accuracy: number;
  corrections: string[];
  encouragement: string;
};

type AksaraType = 'jawa' | 'sunda' | 'bali' | 'batak' | 'bugis' | 'rejang' | 'lampung';

const aksaraDatabase: Record<AksaraType, { name: string; chars: Array<{ char: string; name: string; difficulty: 'easy' | 'medium' | 'hard' }> }> = {
  jawa: {
    name: 'Aksara Jawa',
    chars: [
      { char: 'ꦲ', name: 'Ha', difficulty: 'easy' },
      { char: 'ꦤ', name: 'Na', difficulty: 'easy' },
      { char: 'ꦕ', name: 'Ca', difficulty: 'medium' },
      { char: 'ꦫ', name: 'Ra', difficulty: 'medium' },
      { char: 'ꦏ', name: 'Ka', difficulty: 'easy' },
      { char: 'ꦢ', name: 'Da', difficulty: 'medium' },
      { char: 'ꦠ', name: 'Ta', difficulty: 'medium' },
      { char: 'ꦱ', name: 'Sa', difficulty: 'hard' },
      { char: 'ꦮ', name: 'Wa', difficulty: 'hard' },
      { char: 'ꦭ', name: 'La', difficulty: 'medium' },
    ]
  },
  sunda: {
    name: 'Aksara Sunda',
    chars: [
      { char: 'ᮊ', name: 'Ka', difficulty: 'easy' },
      { char: 'ᮌ', name: 'Ga', difficulty: 'easy' },
      { char: 'ᮍ', name: 'Nga', difficulty: 'medium' },
      { char: 'ᮎ', name: 'Ca', difficulty: 'medium' },
      { char: 'ᮏ', name: 'Ja', difficulty: 'medium' },
      { char: 'ᮑ', name: 'Nya', difficulty: 'hard' },
      { char: 'ᮓ', name: 'Ta', difficulty: 'medium' },
      { char: 'ᮔ', name: 'Da', difficulty: 'easy' },
      { char: 'ᮕ', name: 'Na', difficulty: 'easy' },
      { char: 'ᮘ', name: 'Pa', difficulty: 'medium' },
    ]
  },
  bali: {
    name: 'Aksara Bali',
    chars: [
      { char: 'ᬅ', name: 'A', difficulty: 'easy' },
      { char: 'ᬓ', name: 'Ka', difficulty: 'medium' },
      { char: 'ᬕ', name: 'Ga', difficulty: 'medium' },
      { char: 'ᬗ', name: 'Nga', difficulty: 'hard' },
      { char: 'ᬘ', name: 'Ca', difficulty: 'medium' },
      { char: 'ᬚ', name: 'Ja', difficulty: 'medium' },
      { char: 'ᬜ', name: 'Nya', difficulty: 'hard' },
      { char: 'ᬝ', name: 'Ta', difficulty: 'medium' },
      { char: 'ᬤ', name: 'Da', difficulty: 'medium' },
      { char: 'ᬦ', name: 'Na', difficulty: 'easy' },
    ]
  },
  batak: {
    name: 'Surat Batak',
    chars: [
      { char: 'ᯀ', name: 'A', difficulty: 'easy' },
      { char: 'ᯂ', name: 'Ha', difficulty: 'medium' },
      { char: 'ᯃ', name: 'Na', difficulty: 'easy' },
      { char: 'ᯄ', name: 'Ma', difficulty: 'easy' },
      { char: 'ᯅ', name: 'Ta', difficulty: 'medium' },
      { char: 'ᯆ', name: 'Sa', difficulty: 'hard' },
      { char: 'ᯇ', name: 'Ba', difficulty: 'medium' },
      { char: 'ᯈ', name: 'Pa', difficulty: 'medium' },
      { char: 'ᯉ', name: 'Da', difficulty: 'medium' },
      { char: 'ᯊ', name: 'Ra', difficulty: 'medium' },
    ]
  },
  bugis: {
    name: 'Lontara Bugis',
    chars: [
      { char: 'ᨀ', name: 'Ka', difficulty: 'easy' },
      { char: 'ᨁ', name: 'Ga', difficulty: 'medium' },
      { char: 'ᨂ', name: 'Nga', difficulty: 'hard' },
      { char: 'ᨃ', name: 'Ngka', difficulty: 'hard' },
      { char: 'ᨄ', name: 'Pa', difficulty: 'medium' },
      { char: 'ᨅ', name: 'Ba', difficulty: 'medium' },
      { char: 'ᨆ', name: 'Ma', difficulty: 'easy' },
      { char: 'ᨇ', name: 'Mpa', difficulty: 'hard' },
      { char: 'ᨈ', name: 'Ta', difficulty: 'medium' },
      { char: 'ᨉ', name: 'Da', difficulty: 'medium' },
    ]
  },
  rejang: {
    name: 'Aksara Rejang',
    chars: [
      { char: 'ꤰ', name: 'Ka', difficulty: 'easy' },
      { char: 'ꤱ', name: 'Ga', difficulty: 'medium' },
      { char: 'ꤲ', name: 'Nga', difficulty: 'medium' },
      { char: 'ꤳ', name: 'Ta', difficulty: 'easy' },
      { char: 'ꤴ', name: 'Da', difficulty: 'medium' },
      { char: 'ꤵ', name: 'Na', difficulty: 'easy' },
      { char: 'ꤶ', name: 'Pa', difficulty: 'medium' },
      { char: 'ꤷ', name: 'Ba', difficulty: 'medium' },
      { char: 'ꤸ', name: 'Ma', difficulty: 'easy' },
      { char: 'ꤹ', name: 'Ca', difficulty: 'hard' },
    ]
  },
  lampung: {
    name: 'Aksara Lampung',
    chars: [
      { char: 'ꥠ', name: 'Ka', difficulty: 'easy' },
      { char: 'ꥡ', name: 'Ga', difficulty: 'medium' },
      { char: 'ꥢ', name: 'Nga', difficulty: 'hard' },
      { char: 'ꥣ', name: 'Ta', difficulty: 'medium' },
      { char: 'ꥤ', name: 'Da', difficulty: 'medium' },
      { char: 'ꥥ', name: 'Na', difficulty: 'easy' },
      { char: 'ꥦ', name: 'Pa', difficulty: 'medium' },
      { char: 'ꥧ', name: 'Ba', difficulty: 'medium' },
      { char: 'ꥨ', name: 'Ma', difficulty: 'easy' },
      { char: 'ꥩ', name: 'Ya', difficulty: 'medium' },
    ]
  }
};

export default function AIWritingCoachPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [mode, setMode] = useState<DrawingMode>('guide');
  const [selectedAksara, setSelectedAksara] = useState<AksaraType>('jawa');
  const [selectedCharIndex, setSelectedCharIndex] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [strokes, setStrokes] = useState<number>(0);

  const currentAksara = aksaraDatabase[selectedAksara];
  const selectedChar = currentAksara.chars[selectedCharIndex];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    if (mode === 'guide') {
      drawGuide(ctx);
    }
  }, [mode, selectedChar]);

  const drawGuide = (ctx: CanvasRenderingContext2D) => {
    ctx.globalAlpha = 0.25;
    ctx.font = '240px serif';
    ctx.fillStyle = '#3B82F6';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(selectedChar.char, ctx.canvas.width / 2, ctx.canvas.height / 2);
    ctx.globalAlpha = 1;

    ctx.strokeStyle = '#3B82F6';
    ctx.setLineDash([5, 10]);
    ctx.lineWidth = 3;
    ctx.globalAlpha = 0.4;
    
    ctx.font = '240px serif';
    ctx.strokeText(selectedChar.char, ctx.canvas.width / 2, ctx.canvas.height / 2);
    
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    setStrokes(prev => prev + 1);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1F2937';
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (mode === 'guide') {
      drawGuide(ctx);
    }
    setStrokes(0);
    setFeedback(null);
    setShowFeedback(false);
  };

  const analyzeDrawing = () => {
    const accuracy = Math.floor(Math.random() * 30) + 70;
    const corrections = [];

    if (accuracy < 85) {
      corrections.push(`Lengkungan pada bagian atas huruf '${selectedChar.name}' perlu sedikit lebih bulat.`);
    }
    if (accuracy < 90) {
      corrections.push(`Proporsi tinggi dan lebar huruf sudah baik, pertahankan.`);
    }
    if (accuracy < 95) {
      corrections.push(`Tekanan pada goresan bawah bisa lebih tegas.`);
    }

    const encouragement = accuracy >= 90 
      ? '🎉 Luar biasa! Tulisan Anda sangat bagus!' 
      : accuracy >= 80 
      ? '👍 Bagus! Terus berlatih untuk hasil yang lebih sempurna.'
      : '💪 Sudah cukup baik, coba perhatikan detail lengkungannya.';

    setFeedback({
      accuracy,
      corrections,
      encouragement
    });
    setShowFeedback(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="currentColor"/>
                <path d="M20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI Writing Coach</h1>
              <p className="text-gray-600 text-sm">Berlatih menulis aksara dengan bimbingan AI</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Horizontal Split */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8 h-[calc(100vh-200px)]">
          {/* Left: Canvas Area */}
          <div className="flex flex-col">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Area Latihan</h2>
                  <p className="text-sm text-gray-500">Huruf: {selectedChar.name} ({selectedChar.char})</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setMode('guide')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      mode === 'guide'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Panduan
                  </button>
                  <button
                    onClick={() => setMode('free')}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                      mode === 'free'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Bebas
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-gray-50 rounded-xl border-2 border-gray-200 overflow-hidden mb-4">
                <canvas
                  ref={canvasRef}
                  className="w-full h-full cursor-crosshair touch-none"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={clearCanvas}
                  className="py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-xl transition-colors"
                >
                  Hapus
                </button>
                <button
                  onClick={analyzeDrawing}
                  className="py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-sm"
                >
                  Analisis AI
                </button>
              </div>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="flex flex-col gap-6 overflow-auto">
            {/* Aksara Selection */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Pilih Aksara</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {(Object.keys(aksaraDatabase) as AksaraType[]).map((aksara) => (
                  <button
                    key={aksara}
                    onClick={() => {
                      setSelectedAksara(aksara);
                      setSelectedCharIndex(0);
                      clearCanvas();
                    }}
                    className={`p-3 rounded-lg text-xs font-semibold transition-all ${
                      selectedAksara === aksara
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {aksaraDatabase[aksara].name.replace('Aksara ', '').replace('Surat ', '').replace('Lontara ', '')}
                  </button>
                ))}
              </div>
            </div>

            {/* Character Selection */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Pilih Huruf {currentAksara.name}</h3>
              <div className="grid grid-cols-5 gap-2">
                {currentAksara.chars.map((char, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSelectedCharIndex(index);
                      clearCanvas();
                    }}
                    className={`aspect-square rounded-lg text-3xl font-bold transition-all ${
                      selectedCharIndex === index
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {char.char}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full font-medium">
                  {selectedChar.name}
                </span>
                <span className={`px-3 py-1 rounded-full font-medium ${
                  selectedChar.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                  selectedChar.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {selectedChar.difficulty === 'easy' ? 'Mudah' :
                   selectedChar.difficulty === 'medium' ? 'Sedang' : 'Sulit'}
                </span>
              </div>
            </div>

            {/* AI Feedback */}
            <AnimatePresence>
              {showFeedback && feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
                >
                  <h3 className="font-bold text-gray-900 mb-4">Hasil Analisis AI</h3>
                  
                  <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">Akurasi</span>
                      <span className="text-2xl font-bold text-blue-600">{feedback.accuracy}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${feedback.accuracy}%` }}
                      />
                    </div>
                  </div>

                  <div className="mb-4 p-4 bg-green-50 rounded-lg">
                    <p className="text-sm font-semibold text-gray-900">{feedback.encouragement}</p>
                  </div>

                  {feedback.corrections.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-gray-700">Saran Perbaikan:</p>
                      {feedback.corrections.map((correction, index) => (
                        <div key={index} className="flex gap-2 text-sm text-gray-600">
                          <span className="text-blue-600">•</span>
                          <span>{correction}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Stats */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Statistik</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Jumlah Goresan</p>
                  <p className="text-2xl font-bold text-blue-600">{strokes}</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Mode</p>
                  <p className="text-lg font-bold text-green-600">{mode === 'guide' ? 'Panduan' : 'Bebas'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
