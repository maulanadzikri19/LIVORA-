import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft, Volume2, Coffee, User, ArrowRight, Leaf, Lock
} from 'lucide-react';
import { useSpeech } from '../../hooks/useSpeech';
import BreakModal from '../../components/accessibility/BreakModal';
import gardenImg from '../../assets/images/world-garden-custom.jpg';
import characterKikoBoy from '../../assets/images/character-kiko-boy.jpg';

export default function GardenWorldPage() {
  const navigate = useNavigate();
  const { speak } = useSpeech();
  const [isBreak, setIsBreak] = useState(false);

  const handleListenIntro = () => {
    speak('Selamat datang di Dunia Taman! Di sini kita akan mengenal benda-benda di taman, belajar bermain bersama teman, dan menjaga kebersihan lingkungan.');
  };

  const locations = [
    {
      id: 'park',
      title: 'Taman Bermain',
      desc: 'Ayunan, perosotan, bunga, pohon, dan lainnya',
      image: gardenImg,
      isActive: true,
      itemsCount: 10,
      route: '/park'
    },
    {
      id: 'pond',
      title: 'Kolam & Air Mancur',
      desc: 'Ikan, batu, teratai, dan air mancur',
      emoji: '⛲',
      isActive: true,
      itemsCount: 9,
      route: '/pond'
    },
    {
      id: 'garden-path',
      title: 'Jalan Setapak',
      desc: 'Batu loncatan, pagar, lampu taman',
      isActive: false
    },
    {
      id: 'picnic-area',
      title: 'Area Piknik',
      desc: 'Tikar, bekal, dan meja piknik',
      isActive: false
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF4] pb-20 font-sans">
      {isBreak && <BreakModal onClose={() => setIsBreak(false)} />}

      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 bg-white border-2 border-[#2A4A38] text-[#2A4A38] px-5 py-2.5 rounded-xl font-bold shadow-[0_4px_0_0_#2A4A38] hover:bg-gray-50 active:translate-y-1 active:shadow-none transition-all"
          >
            <ChevronLeft size={20} /> Kembali
          </button>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#EAF5EC] rounded-full border-2 border-[#2A4A38] overflow-hidden flex items-center justify-center shrink-0">
              <img src={gardenImg} alt="Dunia Taman" className="w-full h-full object-cover" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#1A1C19]">Dunia Taman</h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsBreak(true)}
              className="flex items-center gap-2 bg-[#FFDF9D] text-[#785A00] border-2 border-[#785A00] px-4 py-2.5 rounded-xl font-bold shadow-[0_3px_0_0_#785A00] hover:bg-[#F0C04D] active:translate-y-0.5 active:shadow-none transition-all"
            >
              <Coffee size={18} /> <span className="hidden sm:inline">Istirahat</span>
            </button>
            <button className="w-10 h-10 bg-gray-100 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
              <User size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* KONTEN */}
      <div className="max-w-4xl mx-auto px-4 pt-8">

        {/* KARTU KIKO */}
        <div className="bg-white border-2 border-gray-200 rounded-3xl p-6 mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-sm">
          <div className="w-24 h-24 bg-[#C6EBD3] rounded-full border-4 border-[#2A4A38] shrink-0 overflow-hidden">
            <img src={characterKikoBoy} alt="Kawan Kiko" className="w-full h-full object-cover object-top select-none" loading="lazy" draggable={false} />
          </div>
          <div className="flex-1 relative bg-[#FAFAF4] border-2 border-gray-200 rounded-2xl p-6 text-center sm:text-left">
            <div className="hidden sm:block absolute -left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#FAFAF4] border-l-2 border-b-2 border-gray-200 transform rotate-45" />
            <span className="inline-block bg-[#FFDF9D] text-[#785A00] border border-[#785A00] text-xs font-bold px-3 py-1 rounded-full mb-3">Kawan Kiko</span>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-xl font-bold text-gray-800 mb-1">Halo! Ayo kenali benda-benda di taman!</p>
                <p className="text-sm font-medium text-gray-500">Sentuh tombol hijau di bawah untuk mulai belajar bersama.</p>
              </div>
              <button
                onClick={handleListenIntro}
                className="flex items-center gap-2 bg-[#C1E8FF] text-[#004A63] px-4 py-2 rounded-xl text-sm font-bold border-2 border-[#004A63] shadow-[0_3px_0_0_#004A63] hover:bg-[#A0DCFD] active:translate-y-0.5 active:shadow-none transition-all shrink-0"
              >
                <Volume2 size={16} /> Dengarkan Kiko
              </button>
            </div>
          </div>
        </div>

        {/* LANGKAH */}
        <div className="bg-white rounded-2xl p-4 mb-8 flex flex-col sm:flex-row items-center justify-center gap-4 border-2 border-gray-200 shadow-sm">
          <div className="flex items-center gap-3 bg-[#FAFAF4] px-5 py-2 rounded-full border border-gray-200">
            <span className="bg-[#FFDF9D] text-[#785A00] w-7 h-7 rounded-full flex items-center justify-center font-bold border border-[#785A00]">1</span>
            <span className="text-gray-700 font-bold text-sm">Pertama: Pilih satu tempat.</span>
          </div>
          <ArrowRight size={20} className="text-gray-400 hidden sm:block" />
          <div className="flex items-center gap-3 bg-[#FAFAF4] px-5 py-2 rounded-full border border-gray-200">
            <span className="bg-[#C1E8FF] text-[#004A63] w-7 h-7 rounded-full flex items-center justify-center font-bold border border-[#004A63]">2</span>
            <span className="text-gray-700 font-bold text-sm">Lalu: Belajar bersama Kiko.</span>
          </div>
        </div>

        {/* GRID LOKASI */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className={`relative flex flex-col p-5 rounded-3xl border-2 transition-all ${
                loc.isActive ? 'bg-white border-[#2A4A38] shadow-[0_6px_0_0_#2A4A38]' : 'bg-[#F4F4F4] border-gray-200'
              }`}
            >
              <div className="relative w-full h-40 bg-[#F9F9F9] rounded-2xl flex items-center justify-center mb-4 overflow-hidden border border-gray-100">
                {loc.image ? (
                  <img src={loc.image} alt={loc.title} className="w-full h-full object-cover select-none" loading="lazy" />
                ) : (
                  <span className="text-6xl select-none">{loc.emoji || '🌿'}</span>
                )}
                {loc.isActive ? (
                  <span className="absolute top-3 right-3 bg-[#EAF5EC]/90 backdrop-blur-xs text-[#2A4A38] text-xs font-bold px-3 py-1 rounded-full border border-[#2A4A38]">
                    Buka Sekarang
                  </span>
                ) : (
                  <span className="absolute top-3 right-3 bg-gray-200 text-gray-500 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Lock size={12} /> Terkunci
                  </span>
                )}
              </div>

              <div className="flex-1 mb-4">
                <h3 className={`font-display text-2xl font-bold ${loc.isActive ? 'text-gray-800' : 'text-gray-500'}`}>{loc.title}</h3>
                <p className="text-sm font-medium text-gray-500 mt-1">{loc.desc}</p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  {loc.isActive ? (
                    <>
                      <span className="bg-[#F4F4EE] text-[#2A4A38] px-3 py-1 rounded-full text-xs font-bold border border-gray-200 flex items-center gap-1.5">
                        <Leaf size={14} /> {loc.itemsCount} Benda
                      </span>
                      <span className="bg-[#EAF5EC] text-[#2A4A38] px-3 py-1 rounded-full text-xs font-bold border border-[#2A4A38]/20 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#2A4A38]" /> Siap Belajar
                      </span>
                    </>
                  ) : (
                    <span className="bg-transparent text-gray-400 px-3 py-1 rounded-full text-xs font-bold border border-gray-300">Segera Datang</span>
                  )}
                </div>

                {loc.isActive ? (
                  <button
                    onClick={() => navigate(loc.route)}
                    className="w-full flex items-center justify-center gap-2 bg-[#2A4A38] text-white py-3.5 rounded-xl font-bold shadow-[0_4px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all"
                  >
                    Mulai Belajar <ArrowRight size={18} />
                  </button>
                ) : (
                  <button disabled className="w-full flex items-center justify-center gap-2 bg-[#EAEAEA] text-gray-400 py-3.5 rounded-xl font-bold cursor-not-allowed">
                    <Lock size={18} /> Segera Hadir
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
