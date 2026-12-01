import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, Volume2, Sparkles, Heart, RefreshCw, 
  Smile, BookOpen, Hash, Palette, Info
} from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';
import { LETTERS_DATA, ANIMALS_DATA, COLORS_DATA, NUMBERS_DATA } from '../data/academicData';

export default function AcademicLearningPage() {
  const { speak, isSpeaking, stop } = useSpeech();

  // Tab Kategori: 'letters' | 'animals' | 'colors' | 'numbers'
  const [activeTab, setActiveTab] = useState('letters');

  // Kecepatan suara ramah disleksia (0.85 = lambat & terurai, 1.0 = normal)
  const [speechSpeed, setSpeechSpeed] = useState(0.85);

  // Item yang sedang aktif/fokus
  const [selectedLetter, setSelectedLetter] = useState(LETTERS_DATA[0]);
  const [selectedAnimal, setSelectedAnimal] = useState(ANIMALS_DATA[0]);
  const [selectedColor, setSelectedColor] = useState(COLORS_DATA[0]);
  const [selectedNumber, setSelectedNumber] = useState(NUMBERS_DATA[0]);

  // Fungsi memutar suara instan
  const playSound = (text) => {
    speak(text, { rate: speechSpeed });
  };

  // 1. KLIK HURUF: Otomatis berbunyi instan
  const handleSelectLetter = (item) => {
    setSelectedLetter(item);
    playSound(item.soundText);
  };

  // Eja kata huruf
  const handleSpellLetter = (item) => {
    playSound(item.spelling);
  };

  // 2. KLIK HEWAN: Otomatis berbunyi instan
  const handleSelectAnimal = (item) => {
    setSelectedAnimal(item);
    playSound(item.soundText);
  };

  // 3. KLIK WARNA: Otomatis berbunyi instan
  const handleSelectColor = (item) => {
    setSelectedColor(item);
    playSound(item.soundText);
  };

  // 4. KLIK ANGKA: Otomatis berbunyi instan
  const handleSelectNumber = (item) => {
    setSelectedNumber(item);
    playSound(item.soundText);
  };

  return (
    // data-no-global-audio="true" memastikan click listener global tidak menimpa suara edukasi ini!
    <div data-no-global-audio="true" className="space-y-8 pb-24 max-w-6xl mx-auto">
      
      {/* ATAS: Navigasi Kembali & Kontrol Suara */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[#2A4A38] font-bold text-sm bg-white border-2 border-gray-200 px-4 py-2.5 rounded-2xl hover:bg-gray-50 transition-all self-start shadow-xs"
        >
          <ArrowLeft size={18} /> Kembali ke Beranda Belajar
        </Link>

        {/* PENGATUR KECEPATAN SUARA DISLEKSIA */}
        <div className="flex items-center gap-2 bg-[#F4F4EE] p-1.5 rounded-2xl border-2 border-gray-200 self-start sm:self-auto">
          <span className="text-xs font-bold text-gray-600 px-2 flex items-center gap-1.5">
            <Volume2 size={15} /> Kecepatan Suara:
          </span>
          <button
            type="button"
            onClick={() => setSpeechSpeed(0.82)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              speechSpeed < 1.0 
                ? 'bg-[#2A4A38] text-white shadow-xs' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Lambat & Jelas (Disleksia)
          </button>
          <button
            type="button"
            onClick={() => setSpeechSpeed(1.0)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              speechSpeed >= 1.0 
                ? 'bg-[#2A4A38] text-white shadow-xs' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Normal
          </button>
        </div>
      </div>

      {/* HEADER UTAMA */}
      <div className="bg-white border-2 border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm text-center relative overflow-hidden">
        <span className="inline-flex items-center gap-1.5 bg-[#EAF5EC] text-[#2A4A38] px-4 py-1.5 rounded-full text-xs font-bold border border-[#2A4A38]/20 mb-3">
          <Sparkles size={14} /> Belajar Ramah Disleksia & Sensorik
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2A4A38] mb-2">
          Suara Huruf, Hewan, Warna & Angka
        </h1>
        <p className="text-gray-600 font-medium text-sm sm:text-base max-w-xl mx-auto">
          Sentuh kartu apa pun. Kiko akan langsung membacakan nama, kata contoh, dan bunyinya secara otomatis!
        </p>

        {/* 4 TAB PILIHAN BESAR (HURUF / HEWAN / WARNA / ANGKA) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-2xl mx-auto mt-6">
          <button
            type="button"
            onClick={() => { setActiveTab('letters'); playSound('Mari belajar huruf alfabet bersama Kiko!'); }}
            className={`py-3 px-3 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 border-2 transition-all ${
              activeTab === 'letters'
                ? 'bg-[#2A4A38] text-white border-[#1E3629] shadow-[0_4px_0_0_#1A1C19]'
                : 'bg-[#FAFAF4] text-gray-700 border-gray-200 hover:bg-white'
            }`}
          >
            <BookOpen size={18} /> <span>Huruf (A-Z)</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('animals'); playSound('Mari mengenal aneka hewan dan suaranya!'); }}
            className={`py-3 px-3 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 border-2 transition-all ${
              activeTab === 'animals'
                ? 'bg-[#2A4A38] text-white border-[#1E3629] shadow-[0_4px_0_0_#1A1C19]'
                : 'bg-[#FAFAF4] text-gray-700 border-gray-200 hover:bg-white'
            }`}
          >
            <span className="text-lg">🐱</span> <span>Hewan</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('colors'); playSound('Mari mengenal aneka warna yang indah!'); }}
            className={`py-3 px-3 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 border-2 transition-all ${
              activeTab === 'colors'
                ? 'bg-[#2A4A38] text-white border-[#1E3629] shadow-[0_4px_0_0_#1A1C19]'
                : 'bg-[#FAFAF4] text-gray-700 border-gray-200 hover:bg-white'
            }`}
          >
            <Palette size={18} /> <span>Warna</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('numbers'); playSound('Mari berhitung angka satu sampai sepuluh!'); }}
            className={`py-3 px-3 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 border-2 transition-all ${
              activeTab === 'numbers'
                ? 'bg-[#2A4A38] text-white border-[#1E3629] shadow-[0_4px_0_0_#1A1C19]'
                : 'bg-[#FAFAF4] text-gray-700 border-gray-200 hover:bg-white'
            }`}
          >
            <Hash size={18} /> <span>Angka (1-10)</span>
          </button>
        </div>
      </div>

      {/* ==================== 1. MODUL HURUF (A - Z) ==================== */}
      {activeTab === 'letters' && (
        <div className="space-y-8">
          
          {/* SHOWCASE HURUF FOKUS */}
          <div className="bg-white border-[3px] border-[#2A4A38] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#2A4A38] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Huruf Besar */}
              <div 
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl border-4 flex flex-col items-center justify-center font-display font-bold shadow-sm shrink-0"
                style={{ backgroundColor: selectedLetter.color, borderColor: selectedLetter.borderColor }}
              >
                <span className="text-5xl sm:text-6xl text-gray-800 leading-none">{selectedLetter.letter}</span>
                <span className="text-2xl text-gray-600 leading-tight">{selectedLetter.lower}</span>
              </div>

              {/* Kata & Keterangan */}
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-4xl">{selectedLetter.emoji}</span>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-800">
                    {selectedLetter.word}
                  </h2>
                </div>
                <p className="text-gray-600 font-medium text-sm sm:text-base mt-1">
                  Huruf <strong>{selectedLetter.letter}</strong> untuk kata <strong>{selectedLetter.word}</strong>.
                </p>

                {/* Catatan Disleksia (Arah Huruf) */}
                {selectedLetter.dyslexiaNote && (
                  <div className="inline-flex items-center gap-1.5 bg-[#FFF9EB] text-[#785A00] border border-[#FFDF9D] px-3 py-1 rounded-xl text-xs font-bold mt-2.5">
                    <Info size={14} /> Pembeda Arah: {selectedLetter.dyslexiaNote}
                  </div>
                )}
              </div>
            </div>

            {/* Tombol Suara Ulang & Eja */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto shrink-0">
              <button
                type="button"
                onClick={() => playSound(selectedLetter.soundText)}
                className="flex items-center justify-center gap-2.5 bg-[#2A4A38] text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-[0_4px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all"
              >
                <Volume2 size={18} /> <span>Bunyikan Huruf & Kata</span>
              </button>

              <button
                type="button"
                onClick={() => handleSpellLetter(selectedLetter)}
                className="flex items-center justify-center gap-2.5 bg-[#FFDF9D] text-[#785A00] border-2 border-[#785A00] px-6 py-3 rounded-2xl font-bold text-sm shadow-[0_3px_0_0_#785A00] hover:bg-[#F0C04D] active:translate-y-1 active:shadow-none transition-all"
              >
                <RefreshCw size={16} /> <span>Eja Kata ({selectedLetter.word})</span>
              </button>
            </div>
          </div>

          {/* GRID SEMUA HURUF A - Z */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl font-bold text-gray-800">Klik Huruf Apa Saja (Langsung Bersuara)</h3>
              <span className="text-xs font-bold text-gray-500">26 Huruf</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-3 sm:gap-4">
              {LETTERS_DATA.map((item) => {
                const isSelected = selectedLetter.letter === item.letter;
                return (
                  <button
                    key={item.letter}
                    type="button"
                    onClick={() => handleSelectLetter(item)}
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-1 min-h-[115px] relative cursor-pointer ${
                      isSelected
                        ? 'border-[#2A4A38] bg-[#EAF5EC] shadow-[0_4px_0_0_#2A4A38] -translate-y-1'
                        : 'border-gray-200 bg-white hover:border-[#2A4A38]/50 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-baseline gap-1 font-display font-bold">
                      <span className="text-3xl text-gray-800">{item.letter}</span>
                      <span className="text-lg text-gray-500">{item.lower}</span>
                    </div>
                    <span className="text-2xl mt-0.5">{item.emoji}</span>
                    <span className="text-xs font-bold text-gray-700 truncate max-w-full">{item.word}</span>

                    <span className="absolute top-2 right-2 text-gray-400">
                      <Volume2 size={13} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ==================== 2. MODUL HEWAN & SUARA ==================== */}
      {activeTab === 'animals' && (
        <div className="space-y-8">
          
          {/* SHOWCASE HEWAN FOKUS */}
          <div className="bg-white border-[3px] border-[#2A4A38] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#2A4A38] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div 
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl border-4 flex items-center justify-center text-6xl shadow-sm shrink-0"
                style={{ backgroundColor: selectedAnimal.color, borderColor: selectedAnimal.borderColor }}
              >
                <span>{selectedAnimal.emoji}</span>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-800">
                    {selectedAnimal.name}
                  </h2>
                </div>
                <p className="text-[#2A4A38] font-bold text-lg mt-1 flex items-center gap-2">
                  <span className="bg-[#EAF5EC] border border-[#2A4A38]/30 px-3.5 py-1 rounded-full">
                    Suara: {selectedAnimal.soundName}
                  </span>
                </p>
                <p className="text-gray-500 font-medium text-sm mt-2">
                  {selectedAnimal.fact}
                </p>
              </div>
            </div>

            {/* Tombol Suara Hewan */}
            <div className="shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => playSound(selectedAnimal.soundText)}
                className="w-full flex items-center justify-center gap-2.5 bg-[#2A4A38] text-white px-6 py-4 rounded-2xl font-bold text-base shadow-[0_4px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all"
              >
                <Volume2 size={20} /> <span>Dengarkan Suara {selectedAnimal.name}</span>
              </button>
            </div>
          </div>

          {/* GRID SEMUA HEWAN */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl font-bold text-gray-800">Pilih Sahabat Hewan</h3>
              <span className="text-xs font-bold text-gray-500">12 Hewan</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {ANIMALS_DATA.map((item) => {
                const isSelected = selectedAnimal.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectAnimal(item)}
                    className={`p-5 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 min-h-[140px] relative cursor-pointer ${
                      isSelected
                        ? 'border-[#2A4A38] bg-[#EAF5EC] shadow-[0_4px_0_0_#2A4A38] -translate-y-1'
                        : 'border-gray-200 bg-white hover:border-[#2A4A38]/50 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-5xl">{item.emoji}</span>
                    <span className="font-display font-bold text-lg text-gray-800">{item.name}</span>
                    <span className="text-xs font-bold text-[#785A00] bg-[#FFDF9D]/60 px-2.5 py-0.5 rounded-full">
                      {item.soundName}
                    </span>

                    <span className="absolute top-2.5 right-2.5 text-gray-400">
                      <Volume2 size={15} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ==================== 3. MODUL WARNA ==================== */}
      {activeTab === 'colors' && (
        <div className="space-y-8">
          
          {/* SHOWCASE WARNA FOKUS */}
          <div className="bg-white border-[3px] border-[#2A4A38] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#2A4A38] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div 
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl border-4 border-white shadow-md flex items-center justify-center text-4xl shrink-0"
                style={{ backgroundColor: selectedColor.hex }}
              >
                <span>{selectedColor.emoji}</span>
              </div>

              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-800 mb-1">
                  Warna {selectedColor.name}
                </h2>
                <p className="text-gray-700 font-bold text-base mt-1 flex items-center gap-2">
                  <span>Contoh di sekitar:</span>
                  <span className="bg-[#FAFAF4] px-3.5 py-1 rounded-full border border-gray-200 text-gray-800">
                    {selectedColor.emoji} {selectedColor.object}
                  </span>
                </p>
                <p className="text-gray-500 font-medium text-sm mt-2">
                  {selectedColor.desc}
                </p>
              </div>
            </div>

            {/* Tombol Suara Warna */}
            <div className="shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => playSound(selectedColor.soundText)}
                className="w-full flex items-center justify-center gap-2.5 bg-[#2A4A38] text-white px-6 py-4 rounded-2xl font-bold text-base shadow-[0_4px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all"
              >
                <Volume2 size={20} /> <span>Dengarkan Suara Warna</span>
              </button>
            </div>
          </div>

          {/* GRID SEMUA WARNA */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl font-bold text-gray-800">Klik Warna untuk Didengar</h3>
              <span className="text-xs font-bold text-gray-500">10 Warna</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {COLORS_DATA.map((item) => {
                const isSelected = selectedColor.name === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleSelectColor(item)}
                    className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2.5 min-h-[140px] relative cursor-pointer ${
                      isSelected
                        ? 'border-[#2A4A38] bg-[#EAF5EC] shadow-[0_4px_0_0_#2A4A38] -translate-y-1'
                        : 'border-gray-200 bg-white hover:border-[#2A4A38]/50 hover:bg-gray-50'
                    }`}
                  >
                    <div 
                      className="w-14 h-14 rounded-2xl border-2 border-white shadow-sm flex items-center justify-center text-2xl"
                      style={{ backgroundColor: item.hex }}
                    >
                      {item.emoji}
                    </div>
                    <span className="font-bold text-sm text-gray-800 text-center leading-tight">{item.name}</span>
                    <span className="text-[11px] font-medium text-gray-500 truncate max-w-full">{item.object}</span>

                    <span className="absolute top-2.5 right-2.5 text-gray-400">
                      <Volume2 size={14} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ==================== 4. MODUL ANGKA (1 - 10) ==================== */}
      {activeTab === 'numbers' && (
        <div className="space-y-8">
          
          {/* SHOWCASE ANGKA FOKUS */}
          <div className="bg-white border-[3px] border-[#2A4A38] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#2A4A38] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div 
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl border-4 flex items-center justify-center font-display font-bold text-6xl text-gray-800 shadow-sm shrink-0"
                style={{ backgroundColor: selectedNumber.color, borderColor: selectedNumber.borderColor }}
              >
                {selectedNumber.num}
              </div>

              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-800 mb-1">
                  Angka {selectedNumber.num} ({selectedNumber.word})
                </h2>
                <p className="text-gray-500 font-medium text-sm sm:text-base mb-3">
                  Sentuh benda untuk berhitung:
                </p>

                {/* Visual Benda untuk Dihitung Satu per Satu */}
                <div className="flex flex-wrap gap-2 items-center bg-[#FAFAF4] p-3 rounded-2xl border border-gray-200">
                  {selectedNumber.items.map((emojiIcon, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => playSound(`${idx + 1}`)}
                      className="w-10 h-10 bg-white rounded-xl border border-gray-300 flex items-center justify-center text-xl shadow-2xs hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                      title={`Klik hitung: ${idx + 1}`}
                    >
                      {emojiIcon}
                    </button>
                  ))}
                  <span className="text-xs font-bold text-[#2A4A38] ml-2">
                    Total: {selectedNumber.count} benda
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => playSound(selectedNumber.soundText)}
                className="w-full flex items-center justify-center gap-2.5 bg-[#2A4A38] text-white px-6 py-4 rounded-2xl font-bold text-base shadow-[0_4px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all"
              >
                <Volume2 size={20} /> <span>Dengarkan Hitungan</span>
              </button>
            </div>
          </div>

          {/* GRID ANGKA 1 - 10 */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl font-bold text-gray-800">Klik Angka untuk Didengar</h3>
              <span className="text-xs font-bold text-gray-500">10 Angka Berhitung</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {NUMBERS_DATA.map((item) => {
                const isSelected = selectedNumber.num === item.num;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => handleSelectNumber(item)}
                    className={`p-5 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 min-h-[140px] relative cursor-pointer ${
                      isSelected
                        ? 'border-[#2A4A38] bg-[#EAF5EC] shadow-[0_4px_0_0_#2A4A38] -translate-y-1'
                        : 'border-gray-200 bg-white hover:border-[#2A4A38]/50 hover:bg-gray-50'
                    }`}
                  >
                    <span className="font-display font-bold text-4xl sm:text-5xl text-gray-800">{item.num}</span>
                    <span className="text-sm font-bold text-gray-700">{item.word}</span>
                    
                    <div className="flex gap-1 text-base opacity-80">
                      {item.items.slice(0, 3).map((it, i) => (
                        <span key={i}>{it}</span>
                      ))}
                      {item.count > 3 && <span className="text-xs font-bold text-gray-400 self-center">+{item.count - 3}</span>}
                    </div>

                    <span className="absolute top-2.5 right-2.5 text-gray-400">
                      <Volume2 size={14} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* PANDUAN PENDAMPING DI BAGIAN BAWAH */}
      <div className="bg-[#F4F4EE] border-2 border-gray-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white rounded-2xl border border-gray-300 flex items-center justify-center text-[#2A4A38] shrink-0 shadow-xs">
            <Heart size={24} />
          </div>
          <div>
            <h4 className="font-display font-bold text-lg text-gray-800 mb-1">
              Catatan Pembelajaran Disleksia & Sensorik
            </h4>
            <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
              Setiap kali kartu disentuh, suara akan langsung terucap otomatis. Suara pengucapan diatur pada tempo tenang dan jelas untuk mempermudah anak membedakan bunyi fonem tanpa merasa cemas.
            </p>
          </div>
        </div>

        <Link
          to="/calm"
          className="inline-flex items-center gap-2 bg-[#FFDF9D] text-[#785A00] border-2 border-[#785A00] px-5 py-3 rounded-2xl font-bold text-xs shadow-sm hover:bg-[#F0C04D] transition-all shrink-0 whitespace-nowrap"
        >
          <Smile size={16} /> Istirahat di Sudut Tenang
        </Link>
      </div>

    </div>
  );
}
