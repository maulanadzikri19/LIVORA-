import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/NavBar';
import Footer from '../components/layout/Footer';
import { useAuth } from '../context/AuthContext';
import { useSpeech } from '../hooks/useSpeech';
import { 
  User, Mail, Lock, Eye, EyeOff, ArrowRight, 
  ShieldCheck, CheckCircle2, Volume2, Sparkles, Smile, Heart, BookOpen
} from 'lucide-react';

export default function RegisterPage() {
  const { register, error: authError } = useAuth();
  const { speak, isSpeaking, stop } = useSpeech();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'parent', // default parent
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [localError, setLocalError] = useState('');

  const roles = [
    {
      id: 'parent',
      title: 'Orang Tua / Wali',
      desc: 'Mendampingi anak & atur rutinitas',
      icon: <Heart size={20} className="text-[#2A4A38]" />,
    },
    {
      id: 'teacher',
      title: 'Guru / Terapis',
      desc: 'Pandu aktivitas kelas & materi',
      icon: <BookOpen size={20} className="text-[#004A63]" />,
    },
    {
      id: 'child',
      title: 'Anak / Murid',
      desc: 'Belajar langsung bersama Kiko',
      icon: <Smile size={20} className="text-[#785A00]" />,
    },
  ];

  const handleSpeakGuide = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(
        "Halaman Pendaftaran Akun LIVORA. Silakan pilih peran Anda sebagai orang tua, guru, atau anak. Masukkan nama, email, dan kata sandi untuk memulai ruang belajar ramah sensorik."
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError('');

    if (form.password.length < 5) {
      setLocalError('Kata sandi minimal 5 karakter agar aman.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setLocalError('Konfirmasi kata sandi belum sama. Silakan periksa kembali.');
      return;
    }

    const res = register({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
    });

    if (res.ok) {
      // Arahkan ke halaman onboarding untuk memilih setelan sensorik yang nyaman
      navigate('/onboarding');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF4] font-sans text-[#1A1C19] flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-xl bg-white border-2 border-gray-200 rounded-3xl p-6 sm:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          
          {/* HEADER */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-1.5 bg-[#EAF5EC] text-[#2A4A38] px-3.5 py-1 rounded-full text-xs font-bold border border-[#2A4A38]/20 mb-3">
              <Sparkles size={14} /> Pendaftaran Ramah Sensori
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#2A4A38] mb-2">
              Buat Akun Baru
            </h1>
            <p className="text-gray-600 font-medium text-sm max-w-md mx-auto">
              Mulai ruang belajar yang tenang, bebas iklan, dan terstruktur tanpa tekanan.
            </p>

            {/* Tombol Suara Panduan Pendaftaran */}
            <div className="mt-3">
              <button 
                type="button"
                onClick={handleSpeakGuide}
                className="inline-flex items-center gap-2 bg-[#F4F4EE] text-[#2A4A38] border border-gray-300 hover:border-[#2A4A38] px-4 py-1.5 rounded-full text-xs font-bold transition-all"
              >
                <Volume2 size={14} /> {isSpeaking ? 'Hentikan Suara' : 'Dengarkan Petunjuk (Suara)'}
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* PILIH PERAN */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-2.5">
                1. Pilih Peran Pengguna:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {roles.map((r) => {
                  const isSelected = form.role === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setForm({ ...form, role: r.id })}
                      className={`p-3.5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#2A4A38] bg-[#EAF5EC] shadow-sm'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="w-8 h-8 rounded-xl bg-white border border-gray-200 flex items-center justify-center shadow-xs">
                          {r.icon}
                        </div>
                        {isSelected && (
                          <CheckCircle2 size={16} className="text-[#2A4A38]" />
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-gray-800 leading-tight">
                          {r.title}
                        </p>
                        <p className="text-[11px] font-medium text-gray-500 mt-0.5 leading-snug">
                          {r.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* NAMA LENGKAP */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                2. Nama Lengkap / Panggilan
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Contoh: Ibu Rina / Budi"
                  className="w-full pl-11 pr-4 py-3 bg-[#FAFAF4] border-2 border-gray-200 rounded-xl text-gray-800 text-sm font-medium focus:bg-white focus:border-[#2A4A38] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">
                3. Alamat Email
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="nama@email.com"
                  className="w-full pl-11 pr-4 py-3 bg-[#FAFAF4] border-2 border-gray-200 rounded-xl text-gray-800 text-sm font-medium focus:bg-white focus:border-[#2A4A38] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* KATA SANDI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1.5">
                  4. Kata Sandi
                </label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <Lock size={18} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min. 5 karakter"
                    className="w-full pl-11 pr-10 py-3 bg-[#FAFAF4] border-2 border-gray-200 rounded-xl text-gray-800 text-sm font-medium focus:bg-white focus:border-[#2A4A38] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-1.5">
                  5. Ulangi Kata Sandi
                </label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                    <Lock size={18} />
                  </div>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="Ketik ulang sandi"
                    className="w-full pl-11 pr-10 py-3 bg-[#FAFAF4] border-2 border-gray-200 rounded-xl text-gray-800 text-sm font-medium focus:bg-white focus:border-[#2A4A38] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label={showConfirmPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            {/* PESAN KESALAHAN RAMAH */}
            {(localError || authError) && (
              <div className="bg-[#FFF9EB] border border-[#FFDF9D] text-[#785A00] px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#785A00] shrink-0"></span>
                <span>{localError || authError}</span>
              </div>
            )}

            {/* TOMBOL DAFTAR */}
            <button
              type="submit"
              className="w-full bg-[#2A4A38] text-white py-4 rounded-xl font-bold text-base shadow-[0_5px_0_0_#1A1C19] hover:bg-[#1E3629] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
            >
              <span>Lanjut ke Pengaturan Sensori</span>
              <ArrowRight size={18} />
            </button>
          </form>

          {/* JAMINAN PRIVASI & AMAN */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-[#2A4A38]" /> 100% Bebas Iklan & Pelacak
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 size={16} className="text-[#2A4A38]" /> Data Tersimpan Privat
            </span>
          </div>

          {/* TAUTAN SUDAH PUNYA AKUN */}
          <div className="mt-6 text-center text-sm font-medium text-gray-600">
            Sudah memiliki akun?{' '}
            <Link to="/login" className="text-[#2A4A38] font-bold hover:underline">
              Masuk di sini
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
