import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, ChevronRight, Volume2, Sparkles, 
  BookOpen, Star, RefreshCw, ArrowRight,
  Clock, Box, Ruler, LayoutGrid, Compass
} from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';
import { SCHOOL_OBJECTS } from '../data/schoolObjects';
import Illustration from '../components/ui/Illustration';

export default function ClassroomPage() {
  const navigate = useNavigate();
  const { speak } = useSpeech();

  // State navigasi & benda aktif
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeSyllable, setActiveSyllable] = useState(null);
  const [speechSpeed, setSpeechSpeed] = useState(0.85); // 0.85 = ramah disleksia & tenang
  const [viewMode, setViewMode] = useState('focus'); // 'focus' | 'grid'
  const [starCount, setStarCount] = useState(1);
  const [exploredIds, setExploredIds] = useState(new Set([SCHOOL_OBJECTS[0].id]));

  const currentItem = SCHOOL_OBJECTS[selectedIndex];
  const totalItems = SCHOOL_OBJECTS.length;

  // Fungsi memutar suara instan (identik dengan AcademicLearningPage & ConversationPage)
  const playSound = (text, customOpts = {}) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch (_) {}
    }
    speak(text, { rate: speechSpeed, ...customOpts });
  };

  // Pilih benda: langsung terpilih dan bersuara instan
  const handleSelect = (index) => {
    setSelectedIndex(index);
    setActiveSyllable(null);
    const item = SCHOOL_OBJECTS[index];
    if (!exploredIds.has(item.id)) {
      setExploredIds(prev => new Set([...prev, item.id]));
      setStarCount(prev => prev + 1);
    }
    // Suara instan saat benda disentuh
    playSound(`${item.name}. ${item.desc}`);
  };

  const handleNext = () => {
    const nextIdx = selectedIndex < totalItems - 1 ? selectedIndex + 1 : 0;
    handleSelect(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = selectedIndex > 0 ? selectedIndex - 1 : totalItems - 1;
    handleSelect(prevIdx);
  };

  // Suara per suku kata (Sangat penting untuk disleksia dan terapi wicara)
  const handleSyllableClick = (syllable, idx) => {
    setActiveSyllable(idx);
    playSound(syllable, { rate: 0.72, pitch: 1.1 });
    setTimeout(() => setActiveSyllable(null), 1200);
  };

  // Suara eja perlahan per suku kata
  const handleSpellSlow = () => {
    const spelled = currentItem.syllables.join(' ... ');
    playSound(`${spelled}. ${currentItem.name}!`, { rate: 0.68 });
  };

  // Render visual gambar benda nyata
  const renderItemVisual = (item, isHero = false) => {
    if (item.image) {
      return (
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover select-none"
          loading="lazy"
          draggable={false}
        />
      );
    }
    return <BookOpen size={isHero ? 48 : 28} className="text-gray-500" />;
  };

  return (
    <div className="min-h-screen bg-[#FAFAF4] pb-28 font-sans" data-no-global-audio="true">

      {/* 1. HEADER ATAS */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-3">
          <button 
            type="button"
            data-no-global-audio="true"
            onClick={() => navigate('/worlds/school')}
            className="flex items-center gap-1.5 sm:gap-2 bg-white border-2 border-[#2A4A38] text-[#2A4A38] px-3 sm:px-4 py-2 rounded-xl font-bold shadow-[0_4px_0_0_#2A4A38] hover:bg-gray-50 active:translate-y-1 active:shadow-none transition-all text-sm sm:text-base shrink-0"
          >
            <ChevronLeft size={20} /> <span className="hidden sm:inline">Dunia Sekolah</span>
          </button>

          <div className="text-center">
            <span className="text-[11px] sm:text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Dunia Sekolah • Ruang Kelas
            </span>
            <span className="font-display font-bold text-lg sm:text-xl text-[#1A1C19] flex items-center justify-center gap-1.5">
              <span>Mengenal Benda di Kelas</span>
              {starCount > 0 && (
                <span className="bg-[#FFF8E1] text-[#785A00] border border-[#785A00] text-xs px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <Star size={12} className="fill-[#FDCB57] text-[#785A00]" /> {starCount}
                </span>
              )}
            </span>
          </div>

          {/* PENGATUR KECEPATAN SUARA DISLEKSIA */}
          <div className="flex items-center gap-1.5 bg-[#F4F4EE] p-1 rounded-2xl border-2 border-gray-200 shrink-0">
            <button
              type="button"
              data-no-global-audio="true"
              onClick={() => {
                setSpeechSpeed(0.82);
                playSound('Kecepatan suara tenang dan lambat.');
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                speechSpeed < 1.0 
                  ? 'bg-[#2A4A38] text-white shadow-xs' 
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
              title="Suara tenang dan perlahan"
            >
              🐢 Lambat
            </button>
            <button
              type="button"
              data-no-global-audio="true"
              onClick={() => {
                setSpeechSpeed(1.0);
                playSound('Kecepatan suara normal.');
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                speechSpeed >= 1.0 
                  ? 'bg-[#2A4A38] text-white shadow-xs' 
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
              title="Suara kecepatan normal"
            >
              Normal
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-6">

        {/* 2. PENGALIH TAMPILAN (SATU PER SATU / SEMUA BENDA) */}
        <div className="flex items-center justify-between mb-4 bg-white p-2 rounded-2xl border-2 border-gray-200 shadow-sm gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              data-no-global-audio="true"
              onClick={() => setViewMode('focus')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                viewMode === 'focus' 
                  ? 'bg-[#2A4A38] text-white shadow-sm' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Compass size={16} /> <span>Fokus Satu Benda</span>
            </button>

            <button
              type="button"
              data-no-global-audio="true"
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                viewMode === 'grid' 
                  ? 'bg-[#2A4A38] text-white shadow-sm' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <LayoutGrid size={16} /> <span>Lihat Semua ({totalItems})</span>
            </button>
          </div>

          <span className="text-xs font-bold text-gray-500 pr-2">
            Benda {selectedIndex + 1} dari {totalItems}
          </span>
        </div>

        {/* 3. KARTU UTAMA BENDA (HERO CARD BESAR & RAMAH SENSORI) */}
        <div className={`bg-white border-[3px] ${currentItem.colorBorder} rounded-3xl p-6 sm:p-8 shadow-[0_8px_0_0_rgba(0,0,0,0.06)] mb-6 transition-all`}>
          
          {/* Tag Kategori & Tombol Suara */}
          <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider ${currentItem.colorBadge} border border-current/20`}>
                {currentItem.category}
              </span>
              <span className="text-xs font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                {currentItem.actionWord}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button 
                type="button"
                data-no-global-audio="true"
                onClick={() => playSound(`${currentItem.name}. ${currentItem.desc}. Tips: ${currentItem.funFact}`)} 
                className="flex items-center gap-2 bg-[#C1E8FF] text-[#004A63] font-bold px-4 py-2.5 rounded-2xl border-2 border-[#004A63] shadow-[0_3px_0_0_#004A63] hover:bg-[#A0DCFD] active:translate-y-0.5 active:shadow-none transition-all text-sm"
                aria-label="Dengarkan suara penjelasan benda"
              >
                <Volume2 size={18} /> <span>Dengar Suara Benda</span>
              </button>
              
              <button 
                type="button"
                data-no-global-audio="true"
                onClick={handleSpellSlow} 
                className="flex items-center gap-2 bg-[#FFF8E1] text-[#785A00] font-bold px-3 py-2.5 rounded-2xl border-2 border-[#785A00] shadow-[0_3px_0_0_#785A00] hover:bg-[#FFE082] active:translate-y-0.5 active:shadow-none transition-all text-xs sm:text-sm"
                title="Eja pelan per suku kata"
              >
                <RefreshCw size={14} /> <span>Eja Pelan</span>
              </button>
            </div>
          </div>

          {/* Area Visual & Ilustrasi Benda */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-10 my-4">
            <div className={`w-48 h-48 sm:w-56 sm:h-56 ${currentItem.colorBg} rounded-3xl border-4 border-dashed ${currentItem.colorBorder} flex items-center justify-center shadow-inner relative group shrink-0 overflow-hidden`}>
              {renderItemVisual(currentItem, true)}
              <div className="absolute top-2 right-2 bg-white/90 text-[11px] font-bold px-2 py-0.5 rounded-full shadow-sm text-gray-600">
                #{selectedIndex + 1}
              </div>
            </div>

            {/* Nama & Suku Kata Ramah Disleksia */}
            <div className="text-center md:text-left flex-1">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 tracking-wide mb-3">
                {currentItem.name}
              </h2>

              {/* FITUR KHUSUS DISLEKSIA: Suku Kata Terpisah yang Bisa Ditekan */}
              <div className="mb-4">
                <span className="text-xs font-bold text-gray-400 block mb-1.5 uppercase tracking-wider">
                  Sentuh Suku Kata Untuk Mendengarnya:
                </span>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                  {currentItem.syllables.map((syl, sIdx) => {
                    const isPlayingThis = activeSyllable === sIdx;
                    return (
                      <button
                        key={sIdx}
                        type="button"
                        data-no-global-audio="true"
                        onClick={() => handleSyllableClick(syl, sIdx)}
                        className={`text-lg sm:text-2xl font-black font-display px-4 py-2 rounded-2xl border-2 tracking-widest transition-all ${
                          isPlayingThis 
                            ? 'bg-[#2A4A38] text-white border-[#1A1C19] scale-110 shadow-md' 
                            : 'bg-white text-gray-700 border-gray-300 hover:border-[#2A4A38] hover:bg-[#EAF5EC] active:scale-95 shadow-sm'
                        }`}
                        aria-label={`Suku kata ${syl}`}
                      >
                        {syl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Deskripsi & Fungsi */}
              <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed bg-[#FAFAF4] p-3.5 rounded-2xl border border-gray-200">
                "{currentItem.desc}"
              </p>

              {/* Tips Kiko yang Menenangkan */}
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-500 mt-3 justify-center md:justify-start">
                <Sparkles size={16} className="text-[#FDCB57] shrink-0" />
                <span>Tips Kiko: {currentItem.funFact}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. RAK BENDA / GRID EXPLORER (DAPAT DIPILIH LANGSUNG - LANGSUNG BERSUARA) */}
        <div className="bg-white border-2 border-gray-200 rounded-3xl p-5 sm:p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-xl font-bold text-gray-800 flex items-center gap-2">
              <BookOpen size={20} className="text-[#2A4A38]" />
              <span>Semua Benda di Kelas ({totalItems})</span>
            </h3>
            <span className="text-xs font-bold text-[#2A4A38] bg-[#EAF5EC] px-3 py-1 rounded-full">
              Sentuh Kotak Langsung Bersuara 🔊
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {SCHOOL_OBJECTS.map((item, idx) => {
              const isCurrent = idx === selectedIndex;
              const hasExplored = exploredIds.has(item.id);

              return (
                <button
                  key={item.id}
                  type="button"
                  data-no-global-audio="true"
                  onClick={() => handleSelect(idx)}
                  className={`flex flex-col rounded-2xl border-2 transition-all text-center relative overflow-hidden ${
                    isCurrent 
                      ? `${item.colorBg} ${item.colorBorder} shadow-[0_5px_0_0_rgba(0,0,0,0.12)] scale-[1.02] ring-2 ring-[#2A4A38]/30` 
                      : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50 shadow-xs'
                  }`}
                  aria-label={`Benda ${item.name}`}
                >
                  {hasExplored && (
                    <span className="absolute top-2 right-2 z-10 bg-[#2A4A38] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shadow-xs">
                      ✓
                    </span>
                  )}
                  <div className="w-full h-28 sm:h-32 flex items-center justify-center overflow-hidden border-b border-gray-100">
                    {renderItemVisual(item, false)}
                  </div>
                  <div className="p-2 sm:p-2.5 flex flex-col items-center justify-center">
                    <span className={`text-xs sm:text-sm font-bold truncate max-w-full ${
                      isCurrent ? item.colorAccent : 'text-gray-700'
                    }`}>
                      {item.shortName}
                    </span>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {item.actionWord}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* 5. FOOTER NAVIGASI BAWAH (SEBELUMNYA - LANJUT) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 p-3 sm:p-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-30">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <button 
            type="button"
            data-no-global-audio="true"
            onClick={handlePrev}
            className="flex-1 flex items-center justify-center gap-2 bg-white text-[#2A4A38] border-2 border-[#2A4A38] font-bold text-sm sm:text-base py-3 sm:py-3.5 rounded-2xl shadow-[0_3px_0_0_#2A4A38] hover:bg-gray-50 active:translate-y-0.5 active:shadow-none transition-all"
          >
            <ChevronLeft size={20} /> <span>Sebelumnya</span>
          </button>

          {/* Indikator Titik Kemajuan */}
          <div className="hidden sm:flex items-center gap-1.5 px-3">
            {SCHOOL_OBJECTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                data-no-global-audio="true"
                onClick={() => handleSelect(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === selectedIndex 
                    ? 'bg-[#2A4A38] w-6' 
                    : exploredIds.has(item.id) 
                    ? 'bg-[#A3D9B1]' 
                    : 'bg-gray-200'
                }`}
                aria-label={`Buka benda ${idx + 1}`}
              />
            ))}
          </div>

          <button 
            type="button"
            data-no-global-audio="true"
            onClick={handleNext}
            className="flex-1 flex items-center justify-center gap-2 bg-[#2A4A38] text-white border-2 border-[#1A1C19] font-bold text-sm sm:text-base py-3 sm:py-3.5 rounded-2xl shadow-[0_4px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all"
          >
            <span>{selectedIndex === totalItems - 1 ? 'Ulangi dari Awal' : 'Benda Selanjutnya'}</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

    </div>
  );
}
