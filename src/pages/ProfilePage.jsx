import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Illustration from '../components/ui/Illustration';
import { 
  User, Settings, ArrowLeft, CheckCircle2, Sparkles, Smile, ShieldCheck, Heart 
} from 'lucide-react';

export default function ProfilePage() {
  const { user, updateProfile, switchRole } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || 'Teman Belajar');
  const [avatar, setAvatar] = useState(user?.avatar || 'avatar-child-boy');
  const [role, setRole] = useState(user?.role || 'child');
  const [savedToast, setSavedToast] = useState(false);

  const avatars = [
    { id: 'avatar-child-boy', label: 'Kiko Sahabat 1' },
    { id: 'avatar-child-girl', label: 'Kiko Sahabat 2' },
    { id: 'illustration-leaf', label: 'Daun Alam' },
  ];

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || 'Teman Belajar',
      avatar,
      role,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="max-w-2xl mx-auto py-6 space-y-8">
      
      {/* TOMBOL KEMBALI */}
      <div className="flex items-center justify-between">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[#2A4A38] font-bold hover:underline text-sm bg-white border border-gray-200 px-4 py-2 rounded-xl shadow-xs"
        >
          <ArrowLeft size={16} /> Kembali ke Beranda Belajar
        </Link>
        <span className="inline-flex items-center gap-1.5 bg-[#EAF5EC] text-[#2A4A38] px-3 py-1 rounded-full text-xs font-bold border border-[#2A4A38]/20">
          <ShieldCheck size={14} /> Bebas Akun & Password
        </span>
      </div>

      <div className="bg-white border-2 border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
          <div className="w-16 h-16 bg-[#C6EBD3] rounded-2xl border-2 border-[#2A4A38] flex items-center justify-center overflow-hidden shrink-0 shadow-xs">
            <Illustration name={avatar} alt="Karakter Terpilih" size={54} />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-800">
              Profil Karakter Belajar
            </h1>
            <p className="text-gray-500 font-medium text-sm">
              Semua pengaturan tersimpan langsung di perangkat ini tanpa butuh login.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          
          {/* NAMA PANGGILAN */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">
              Nama Panggilan Anak:
            </label>
            <input 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Budi / Alya"
              className="w-full px-4 py-3 bg-[#FAFAF4] border-2 border-gray-200 rounded-xl font-bold text-gray-800 text-base focus:bg-white focus:border-[#2A4A38] focus:outline-none transition-colors"
            />
            <p className="text-xs text-gray-400 font-medium mt-1">
              Nama ini akan disapa oleh Kiko di layar beranda.
            </p>
          </div>

          {/* PILIH KARAKTER / AVATAR */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2.5">
              Pilih Karakter Favorit:
            </label>
            <div className="grid grid-cols-3 gap-3">
              {avatars.map((item) => {
                const isSelected = avatar === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAvatar(item.id)}
                    className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                      isSelected 
                        ? 'border-[#2A4A38] bg-[#EAF5EC] shadow-sm' 
                        : 'border-gray-200 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-14 h-14 bg-white rounded-full border border-gray-200 flex items-center justify-center overflow-hidden">
                      <Illustration name={item.id} alt={item.label} size={44} />
                    </div>
                    <span className="text-xs font-bold text-gray-700 text-center">
                      {item.label}
                    </span>
                    {isSelected && (
                      <CheckCircle2 size={16} className="text-[#2A4A38]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* PILIH PERAN / MODE TAMPILAN */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">
              Mode Pengguna:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('child')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  role === 'child'
                    ? 'border-[#2A4A38] bg-[#EAF5EC]'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Smile size={18} className="text-[#2A4A38]" />
                  <span className="font-bold text-gray-800 text-sm">Mode Anak (Mandiri)</span>
                </div>
                <p className="text-xs text-gray-500 font-medium">
                  Tampilan ramah anak, instruksi visual, dan bebas gangguan.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setRole('parent')}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  role !== 'child'
                    ? 'border-[#2A4A38] bg-[#EAF5EC]'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <Heart size={18} className="text-[#2A4A38]" />
                  <span className="font-bold text-gray-800 text-sm">Mode Pendamping</span>
                </div>
                <p className="text-xs text-gray-500 font-medium">
                  Untuk orang tua & guru mengatur materi dan melihat panduan.
                </p>
              </button>
            </div>
          </div>

          {/* TOAST SUKSES */}
          {savedToast && (
            <div className="bg-[#EAF5EC] border-2 border-[#2A4A38] text-[#2A4A38] px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-2 animate-[fadeIn_0.2s_ease-out]">
              <CheckCircle2 size={18} />
              <span>Karakter dan nama baru berhasil disimpan!</span>
            </div>
          )}

          {/* TOMBOL SIMPAN */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 bg-[#2A4A38] text-white py-3.5 px-6 rounded-xl font-bold text-sm shadow-[0_4px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <Sparkles size={16} /> Simpan Perubahan
            </button>

            <Link
              to="/accessibility"
              className="inline-flex items-center justify-center gap-2 bg-[#FAFAF4] text-[#2A4A38] border-2 border-gray-200 hover:border-[#2A4A38] py-3.5 px-6 rounded-xl font-bold text-sm transition-colors"
            >
              <Settings size={16} /> Buka Pengaturan Aksesibilitas
            </Link>
          </div>

        </form>

      </div>
    </div>
  );
}
