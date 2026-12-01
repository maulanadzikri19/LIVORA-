import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Coffee, ChevronDown, Home, Settings, Menu, X, Palette, Smile
} from 'lucide-react';
import Illustration from '../ui/Illustration';
import livoraLogo from '../../assets/images/livora-logo.jpg';

export default function Navbar() {
  const { user } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hanya Beranda & Berkreasi di navbar (Pilih Dunia, Jadwal Visual, & Panduan Pendamping sudah dihapus sesuai arahan)
  const navLinks = [
    { name: 'Beranda', path: '/', icon: <Home size={18} /> },
    { name: 'Berkreasi', path: '/learning', icon: <Palette size={18} /> },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAFAF4] border-b-2 border-gray-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
        
        {/* KIRI: Logo LIVORA */}
        <Link 
          to="/" 
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 no-underline shrink-0"
        >
          <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center shrink-0 border border-gray-200 bg-[#FAFAF4] shadow-xs">
            <img
              src={livoraLogo}
              alt="Logo LIVORA"
              className="w-full h-full object-cover object-top scale-110 select-none"
              draggable={false}
            />
          </div>
          <div className="block">
            <h1 className="font-display text-2xl font-bold text-[#2A4A38] leading-none">LIVORA</h1>
            <p className="text-[11px] font-bold text-gray-500 whitespace-nowrap mt-0.5">Ruang Belajar Ramah Sensorik</p>
          </div>
        </Link>

        {/* MENU TENGAH: Bersih, Lega, dan Ramah Sensori */}
        <nav className="hidden md:flex items-center gap-2 lg:gap-3">
          {navLinks.map((link) => (
            <NavLink 
              key={link.name} 
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => `flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                isActive 
                  ? 'bg-[#2A4A38] text-white shadow-[0_2px_0_0_#1A1C19]' 
                  : 'text-gray-700 hover:text-[#2A4A38] hover:bg-[#EAF5EC]'
              }`}
            >
              {link.icon} <span>{link.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* AKSI KANAN: Sudut Tenang & Profil Karakter */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Tombol Istirahat / Sudut Tenang (Warna Kuning Madu Ramah Anak) */}
          <Link 
            to="/calm" 
            className="flex items-center gap-2 bg-[#FFDF9D] text-[#785A00] px-4 py-2.5 rounded-xl font-bold text-sm border-2 border-[#785A00] shadow-[0_3px_0_0_#785A00] hover:bg-[#F0C04D] active:translate-y-0.5 active:shadow-none transition-all whitespace-nowrap"
            title="Buka Sudut Tenang untuk relaksasi napas & istirahat"
          >
            <Coffee size={16} /> <span>Sudut Tenang</span>
          </Link>

          {/* Profil / Karakter Anak */}
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 bg-white border-2 border-gray-200 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors shadow-xs"
              aria-label="Pengaturan profil dan karakter"
            >
              <div className="w-7 h-7 bg-[#C6EBD3] rounded-full border border-[#2A4A38] flex items-center justify-center overflow-hidden shrink-0">
                <Illustration name={user?.avatar || "avatar-child-boy"} alt="Karakter" size={24} />
              </div>
              <span className="font-bold text-gray-800 text-sm hidden sm:block max-w-[120px] truncate">
                {user?.name || 'Teman Belajar'}
              </span>
              <ChevronDown size={14} className="text-gray-500 shrink-0" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-60 bg-white border-2 border-gray-100 rounded-2xl shadow-xl py-2 z-50 animate-[fadeIn_0.15s_ease-out]">
                <div className="px-4 py-2.5 border-b border-gray-100 bg-[#FAFAF4] rounded-t-xl">
                  <p className="font-bold text-gray-800 text-sm truncate">{user?.name || 'Teman Belajar'}</p>
                  <p className="text-[11px] text-[#2A4A38] font-bold mt-0.5">Akses Terbuka & Ramah Sensori</p>
                </div>

                <div className="py-1">
                  <Link 
                    to="/profile" 
                    onClick={() => setShowProfileMenu(false)} 
                    className="w-full text-left px-4 py-2.5 text-gray-700 font-bold hover:bg-[#EAF5EC] flex items-center gap-2.5 text-sm no-underline transition-colors"
                  >
                    <Smile size={16} className="text-[#2A4A38]" /> Ganti Nama & Karakter
                  </Link>

                  <Link 
                    to="/accessibility" 
                    onClick={() => setShowProfileMenu(false)} 
                    className="w-full text-left px-4 py-2.5 text-gray-700 font-bold hover:bg-[#EAF5EC] flex items-center gap-2.5 text-sm no-underline transition-colors"
                  >
                    <Settings size={16} className="text-[#2A4A38]" /> Pengaturan Aksesibilitas
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Hamburger Menu untuk Mobile */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 rounded-xl hover:bg-gray-100 border border-gray-200"
            aria-label="Buka menu navigasi"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* ==================== MOBILE DROPDOWN DRAWER ==================== */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-2 shadow-lg animate-[fadeIn_0.2s_ease-out]">
          <div className="px-3 py-2 bg-[#FAFAF4] rounded-xl flex items-center justify-between mb-2 border border-gray-200">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-[#C6EBD3] rounded-full border border-[#2A4A38] flex items-center justify-center overflow-hidden">
                <Illustration name={user?.avatar || "avatar-child-boy"} alt="Karakter" size={28} />
              </div>
              <div>
                <p className="font-bold text-sm text-gray-800 leading-tight">{user?.name || 'Teman Belajar'}</p>
                <p className="text-[11px] font-bold text-[#2A4A38]">Akses Langsung</p>
              </div>
            </div>
            <Link 
              to="/profile" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold text-[#2A4A38] underline"
            >
              Ubah
            </Link>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-colors ${
                  isActive ? 'bg-[#2A4A38] text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {link.icon} <span>{link.name}</span>
              </NavLink>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <Link 
              to="/calm" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#FFDF9D] text-[#785A00] px-4 py-3 rounded-xl font-bold text-sm border-2 border-[#785A00] shadow-sm"
            >
              <Coffee size={18} /> <span>Buka Sudut Tenang</span>
            </Link>

            <Link 
              to="/accessibility" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#FAFAF4] text-[#2A4A38] border border-[#2A4A38]/30 px-4 py-2.5 rounded-xl font-bold text-xs"
            >
              <Settings size={16} /> <span>Pengaturan Aksesibilitas</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
