import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AccessibilityProvider } from './context/AccessibilityContext';
import { ProgressProvider } from './context/ProgressContext';

// Komponen Global
import Layout from './components/layout/Layout';
import AccessibilityPanel from './components/accessibility/AccessibilityPanel';
import GlobalAudioFeedback from './components/accessibility/GlobalAudioFeedback';

// Halaman Utama & Akses Terbuka
import LandingPage from './pages/LandingPage';
import ChildDashboard from './pages/ChildDashboard';
import AcademicLearningPage from './pages/AcademicLearningPage';
import WorldsPage from './pages/WorldsPage';
import WorldDetailPage from './pages/WorldDetailPage';
import MissionPage from './pages/MissionPage';
import LearningHubPage from './pages/LearningHubPage';
import ActivityPage from './pages/ActivityPage';
import AiCompanionPage from './pages/AiCompanionPage';
import ProgressPage from './pages/ProgressPage';
import ParentDashboardPage from './pages/ParentDashboardPage';
import ProfilePage from './pages/ProfilePage';
import AccessibilityPage from './pages/AccessibilityPage';
import OnboardingPage from './pages/OnboardingPage';
import NotFoundPage from './pages/NotFoundPage';

// Halaman Khusus
import CalmCornerPage from './pages/SudutTenang/CalmCornerPage';
import VisualSchedulePage from './pages/JadwalVisual/VisualSchedulePage';
import ClassroomPage from './pages/ClassroomPage';
import LibraryPage from './pages/LibraryPage';
import ParkPage from './pages/ParkPage';
import PondPage from './pages/PondPage';
import DailyRoutinePage from './pages/DailyRoutinePage';
import HomeObjectsPage from './pages/HomeObjectsPage';
import ConversationPage from './pages/ConversationPage';

export default function App() {
  return (
    <AccessibilityProvider>
      <AuthProvider>
        <ProgressProvider>
          <BrowserRouter>
            <Routes>
              {/* --- RUTE UTAMA DALAM LAYOUT (SEMUA TERBUKA LANGSUNG TANPA LOGIN) --- */}
              <Route element={<Layout />}>
                {/* Saat dibuka, langsung tampil Dashboard Belajar Anak */}
                <Route path="/" element={<ChildDashboard />} />
                <Route path="/dashboard" element={<ChildDashboard />} />
                
                {/* Belajar Huruf, Angka, & Warna (Ramah Disleksia & Sensorik) */}
                <Route path="/academic" element={<AcademicLearningPage />} />
                <Route path="/learning/academic" element={<AcademicLearningPage />} />
                
                {/* Latihan Percakapan Singkat Sehari-hari */}
                <Route path="/conversation" element={<ConversationPage />} />
                <Route path="/percakapan" element={<ConversationPage />} />
                <Route path="/learning/conversation" element={<ConversationPage />} />
                
                {/* Eksplorasi Dunia & Rutinitas */}
                <Route path="/worlds" element={<WorldsPage />} />
                <Route path="/learning" element={<LearningHubPage />} />
                <Route path="/learning/:activityId" element={<ActivityPage />} />
                <Route path="/schedule" element={<VisualSchedulePage />} />
                
                {/* Panduan Pendamping untuk Orang Tua & Guru */}
                <Route path="/guide" element={<LandingPage />} />
                <Route path="/about" element={<LandingPage />} />

                {/* Profil Ramah Anak, Aksesibilitas, dan Pendamping */}
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/accessibility" element={<AccessibilityPage />} />
                <Route path="/parent-dashboard" element={<ParentDashboardPage />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="/onboarding" element={<OnboardingPage />} />
                <Route path="/ai-companion" element={<AiCompanionPage />} />
                
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* Halaman Misi & Dunia Layar Penuh */}
              <Route path="/worlds/:worldId" element={<WorldDetailPage />} />
              <Route path="/mission/:missionId" element={<MissionPage />} />
              <Route path="/classroom" element={<ClassroomPage />} />
              <Route path="/lesson/classroom" element={<ClassroomPage />} />
              <Route path="/worlds/school/classroom" element={<ClassroomPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/worlds/school/library" element={<LibraryPage />} />
              <Route path="/park" element={<ParkPage />} />
              <Route path="/worlds/nature/park" element={<ParkPage />} />
              <Route path="/pond" element={<PondPage />} />
              <Route path="/worlds/nature/pond" element={<PondPage />} />
              <Route path="/daily-routine" element={<DailyRoutinePage />} />
              <Route path="/home-objects" element={<HomeObjectsPage />} />
              <Route path="/home-objects/:roomId" element={<HomeObjectsPage />} />
              <Route path="/worlds/home/objects" element={<HomeObjectsPage />} />

              {/* Sudut Tenang (Layar Tenang Mandiri) */}
              <Route path="/calm" element={<CalmCornerPage />} />

              {/* Tautan Login / Register dialihkan langsung ke Beranda */}
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="/register" element={<Navigate to="/" replace />} />
            </Routes>
            
            {/* Fitur Aksesibilitas Global yang selalu aktif */}
            <AccessibilityPanel />
            <GlobalAudioFeedback /> 
            
          </BrowserRouter>
        </ProgressProvider>
      </AuthProvider>
    </AccessibilityProvider>
  );
}
