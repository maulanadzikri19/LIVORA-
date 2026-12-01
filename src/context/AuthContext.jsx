import { createContext, useContext, useEffect, useState } from 'react';

const PROFILE_KEY = 'livora_active_profile';
const Ctx = createContext(null);

const DEFAULT_PROFILE = {
  id: 'teman-livora',
  name: 'Teman Belajar',
  role: 'child', // 'child' | 'parent' | 'teacher'
  avatar: 'avatar-child-boy',
  onboardingDone: true,
};

function readJSON(k, fallback) {
  try {
    const r = localStorage.getItem(k);
    return r ? JSON.parse(r) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  // Pengguna selalu aktif otomatis tanpa perlu login atau registrasi
  const [user, setUser] = useState(() => readJSON(PROFILE_KEY, DEFAULT_PROFILE));

  useEffect(() => {
    if (user) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(user));
    }
  }, [user]);

  // Fungsi ganti nama atau avatar ramah anak tanpa password
  const updateProfile = (updates) => {
    setUser((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  // Switch cepat peran (Mode Anak <-> Mode Pendamping)
  const switchRole = (newRole) => {
    setUser((prev) => ({
      ...prev,
      role: newRole,
    }));
  };

  // Fungsi kompatibilitas mundur agar kode lama tetap aman
  const login = () => ({ ok: true, user });
  const register = ({ name, role }) => {
    if (name) updateProfile({ name, role: role || 'child' });
    return { ok: true, user };
  };
  const logout = () => {
    // Reset kembali ke profil bawaan teman belajar
    setUser(DEFAULT_PROFILE);
  };
  const markOnboardingDone = () => {
    setUser((prev) => ({ ...prev, onboardingDone: true }));
  };

  return (
    <Ctx.Provider
      value={{
        user,
        error: null,
        updateProfile,
        switchRole,
        login,
        register,
        logout,
        markOnboardingDone,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  return useContext(Ctx);
}
