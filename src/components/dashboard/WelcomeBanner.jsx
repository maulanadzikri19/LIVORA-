import { useAuth } from '../../context/AuthContext';
import { Volume2, Play } from 'lucide-react';
import { useSpeech } from '../../hooks/useSpeech';
import characterKikoBoy from '../../assets/images/character-kiko-boy.jpg';

export default function WelcomeBanner() {
  const { user } = useAuth();
  const { speak } = useSpeech();
  const firstName = user?.name?.split(' ')[0] || 'Teman';

  return (
    <section className="w-full">
      <div className="bg-white border-2 border-gray-200 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-sm">
        
        {/* KIRI: Teks & Tombol */}
        <div className="flex-1 w-full">
          <div className="flex items-center gap-3 mb-3">
            <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-800">Halo, {firstName}!</h1>
            <button 
              onClick={() => speak(`Halo ${firstName}, mau lanjut belajar?`)} 
              className="p-2 bg-[#C1E8FF] text-[#004A63] rounded-full hover:bg-[#A0DCFD] transition-colors"
              aria-label="Dengarkan salam"
            >
              <Volume2 size={20} />
            </button>
          </div>
          <p className="text-gray-500 text-lg font-medium mb-6">Senang bertemu lagi. Mau lanjut belajar atau pilih kegiatan baru?</p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 bg-[#2A4A38] text-white px-6 py-3.5 rounded-2xl font-bold text-lg shadow-[0_5px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all">
              <Play size={20} fill="currentColor" /> Lanjutkan Belajar
            </button>
            <span className="inline-block bg-[#EAF5EC] text-[#2A4A38] px-4 py-2 rounded-full text-sm font-bold border-2 border-[#2A4A38]/20">
              Cuci Tangan • Langkah 3 dari 6
            </span>
          </div>
        </div>

        {/* KANAN: Karakter Kiko */}
        <div className="flex items-end shrink-0 relative w-full md:w-auto justify-center md:justify-end">
          {/* Karakter Kiko (Bebas tanpa bulatan & ukuran jauh lebih besar) */}
          <div className="w-36 h-52 sm:w-48 sm:h-64 md:w-60 md:h-80 overflow-hidden flex items-end justify-center shrink-0">
            <img 
              src={characterKikoBoy} 
              alt="Kawan Kiko" 
              className="w-full h-full object-cover object-center select-none"
              loading="lazy"
              draggable={false}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
