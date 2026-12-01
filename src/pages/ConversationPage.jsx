import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, Volume2, Sparkles, Heart, MessageCircle, 
  Smile, Info, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';
import { CONVERSATION_CATEGORIES, CONVERSATION_PHRASES } from '../data/conversationPhrases';

export default function ConversationPage() {
  const { speak } = useSpeech();

  // Kategori aktif: 'semua' | 'sapaan' | 'bantuan' | 'bermain' | 'sopan'
  const [activeCategory, setActiveCategory] = useState('semua');

  // Kecepatan suara ramah sensori (0.85 = lambat & tenang, 1.0 = normal)
  const [speechSpeed, setSpeechSpeed] = useState(0.85);

  // Percakapan yang sedang aktif/fokus
  const [selectedPhrase, setSelectedPhrase] = useState(CONVERSATION_PHRASES[0]);

  // Bunyikan teks secara instan
  const playSound = (text) => {
    speak(text, { rate: speechSpeed });
  };

  // Klik kartu kotak percakapan: langsung terpilih dan bersuara instan
  const handleSelectPhrase = (item) => {
    setSelectedPhrase(item);
    playSound(item.soundText);
  };

  // Filter daftar berdasarkan kategori yang dipilih
  const filteredPhrases = activeCategory === 'semua'
    ? CONVERSATION_PHRASES
    : CONVERSATION_PHRASES.filter(p => p.category === activeCategory);

  return (
    // data-no-global-audio="true" memastikan click listener global tidak menimpa suara percakapan ini
    <div data-no-global-audio="true" className="space-y-8 pb-24 max-w-6xl mx-auto font-sans">
      
      {/* 1. ATAS: Navigasi Kembali & Kontrol Kecepatan Suara */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[#2A4A38] font-bold text-sm bg-white border-2 border-gray-200 px-4 py-2.5 rounded-2xl hover:bg-gray-50 transition-all self-start shadow-xs no-underline"
        >
          <ArrowLeft size={18} /> Kembali ke Beranda Belajar
        </Link>

        {/* PENGATUR KECEPATAN SUARA */}
        <div className="flex items-center gap-2 bg-[#F4F4EE] p-1.5 rounded-2xl border-2 border-gray-200 self-start sm:self-auto">
          <span className="text-xs font-bold text-gray-600 px-2 flex items-center gap-1.5">
            <Volume2 size={15} /> Kecepatan Suara:
          </span>
          <button
            type="button"
            onClick={() => setSpeechSpeed(0.82)}
            data-no-global-audio="true"
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              speechSpeed < 1.0 
                ? 'bg-[#2A4A38] text-white shadow-xs' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Lambat & Jelas
          </button>
          <button
            type="button"
            onClick={() => setSpeechSpeed(1.0)}
            data-no-global-audio="true"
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

      {/* 2. HEADER JUDUL */}
      <div className="bg-[#EAF5EC] border-2 border-[#C6EBD3] rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#2A4A38] font-bold text-sm mb-1 uppercase tracking-wider">
            <MessageCircle size={18} />
            <span>Percakapan Singkat Sehari-hari</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1C19]">
            Latihan Berbicara Santun Bersama Teman
          </h1>
          <p className="text-gray-600 text-sm sm:text-base mt-1">
            Sentuh kotak ucapan di bawah untuk mendengarkan suaranya. Ayo tirukan perlahan-lahan!
          </p>
        </div>
        <div className="w-16 h-16 rounded-2xl bg-white border-2 border-[#2A4A38] flex items-center justify-center text-3xl shadow-sm shrink-0">
          🗣️
        </div>
      </div>

      {/* 3. TAB PILIHAN KATEGORI PERCAKAPAN */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {CONVERSATION_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              data-no-global-audio="true"
              onClick={() => {
                setActiveCategory(cat.id);
                playSound(`Kategori ${cat.label}`);
              }}
              className={`py-3 px-3 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 border-2 transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#2A4A38] text-white border-[#1E3629] shadow-[0_4px_0_0_#1A1C19]'
                  : 'bg-[#FAFAF4] text-gray-700 border-gray-200 hover:bg-white'
              }`}
            >
              <span className="text-lg">{cat.icon}</span> 
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. SHOWCASE PERCAKAPAN FOKUS (PERSIS SEPERTI SHOWCASE HURUF FOKUS) */}
      <div className="bg-white border-[3px] border-[#2A4A38] rounded-3xl p-6 sm:p-8 shadow-[0_6px_0_0_#2A4A38] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left w-full">
          
          {/* Kotak Emoji Besar Berwarna */}
          <div 
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl border-4 flex items-center justify-center shadow-sm shrink-0"
            style={{ backgroundColor: selectedPhrase.bgColor, borderColor: selectedPhrase.borderColor }}
          >
            <span className="text-5xl sm:text-6xl">{selectedPhrase.emoji}</span>
          </div>

          {/* Kalimat & Informasi Penggunaan */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EAF5EC] text-[#2A4A38] border border-[#C6EBD3]">
                {selectedPhrase.tag}
              </span>
              <span className="text-xs font-bold text-gray-500">
                Percakapan {selectedPhrase.shortLabel}
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
              "{selectedPhrase.phrase}"
            </h2>

            <div className="mt-3 space-y-1.5 text-left">
              <p className="text-gray-600 font-medium text-sm sm:text-base flex items-start gap-2">
                <span className="text-base">💡</span>
                <span><strong>Kapan bicara ini?</strong> {selectedPhrase.situation}</span>
              </p>
              
              <p className="text-gray-700 font-medium text-sm sm:text-base bg-[#FFF9EB] border border-[#FDE6B1] p-2.5 rounded-xl flex items-start gap-2">
                <span className="text-base">💬</span>
                <span><strong>{selectedPhrase.response}</strong></span>
              </p>
            </div>
          </div>
        </div>

        {/* Tombol Suara Utama & Balasan */}
        <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
          <button
            type="button"
            data-no-global-audio="true"
            onClick={() => playSound(selectedPhrase.soundText)}
            className="flex items-center justify-center gap-2.5 bg-[#2A4A38] text-white px-6 py-4 rounded-2xl font-bold text-base shadow-[0_4px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all"
          >
            <Volume2 size={20} /> <span>Bunyikan Kalimat</span>
          </button>

          <button
            type="button"
            data-no-global-audio="true"
            onClick={() => playSound(selectedPhrase.responseSound)}
            className="flex items-center justify-center gap-2.5 bg-[#FFDF9D] text-[#785A00] border-2 border-[#785A00] px-6 py-3.5 rounded-2xl font-bold text-sm shadow-[0_3px_0_0_#785A00] hover:bg-[#F0C04D] active:translate-y-1 active:shadow-none transition-all"
          >
            <span>🗣️ Balasan Teman</span>
          </button>
        </div>
      </div>

      {/* 5. GRID KOTAK PERCAKAPAN (PERSIS SEPERTI GRID HURUF A - Z) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-bold text-gray-800">
            Klik Kotak Mana Saja (Langsung Bersuara 🔊)
          </h3>
          <span className="text-xs font-bold text-[#2A4A38] bg-[#EAF5EC] px-3 py-1 rounded-full">
            {filteredPhrases.length} Percakapan
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredPhrases.map((item) => {
            const isSelected = selectedPhrase.id === item.id;

            return (
              <button
                key={item.id}
                type="button"
                data-no-global-audio="true"
                onClick={() => handleSelectPhrase(item)}
                className={`p-4 rounded-3xl border-[3px] text-left transition-all flex flex-col justify-between min-h-[140px] relative ${
                  isSelected
                    ? 'border-[#2A4A38] ring-4 ring-[#2A4A38]/20 shadow-[0_6px_0_0_#2A4A38] -translate-y-1'
                    : 'border-gray-200 hover:border-[#2A4A38]/50 shadow-[0_4px_0_0_#E5E5E5] hover:shadow-[0_6px_0_0_#D1D5DB] hover:-translate-y-0.5'
                }`}
                style={{ backgroundColor: isSelected ? '#FFFFFF' : item.bgColor }}
              >
                {/* Emoji & Icon Suara */}
                <div className="flex items-center justify-between w-full mb-2">
                  <span className="text-4xl">{item.emoji}</span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
                    isSelected ? 'bg-[#2A4A38] text-white border-[#2A4A38]' : 'bg-white/80 text-gray-600 border-gray-300'
                  }`}>
                    <Volume2 size={16} />
                  </div>
                </div>

                {/* Teks Singkat & Kalimat */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                    {item.shortLabel}
                  </span>
                  <h4 className="font-display text-base sm:text-lg font-bold text-gray-800 leading-snug line-clamp-2 mt-0.5">
                    "{item.phrase}"
                  </h4>
                </div>

                {/* Indikator Terpilih */}
                {isSelected && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] font-bold text-[#2A4A38] bg-[#EAF5EC] px-2 py-0.5 rounded-full border border-[#2A4A38]">
                    <CheckCircle2 size={12} /> Aktif
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
