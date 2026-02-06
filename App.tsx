
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import BookAppointmentScreen from './screens/BookAppointmentScreen';
import DoctorProfileScreen from './screens/DoctorProfileScreen';
import LiveQueueScreen from './screens/LiveQueueScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import ProfileScreen from './screens/ProfileScreen';
import SymptomCheckScreen from './screens/SymptomCheckScreen';
import AIChatScreen from './screens/AIChatScreen';
import NearbyClinicsScreen from './screens/NearbyClinicsScreen';
import HospitalProfileScreen from './screens/HospitalProfileScreen';
import TokenScreen from './screens/TokenScreen';
import VideoCallScreen from './screens/VideoCallScreen';
import MessageClinicScreen from './screens/MessageClinicScreen';
import { User } from './types';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Simulate "Checking Session" from Backend
    const checkSession = async () => {
      const activeSession = localStorage.getItem('clinic_active_session');
      if (activeSession) {
        setUser(JSON.parse(activeSession));
      }
      setLoading(false);
    };
    checkSession();

    if (window.Notification && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const handleAuthAction = (userData: User) => {
    localStorage.setItem('clinic_active_session', JSON.stringify(userData));
    setUser(userData);
    navigate('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('clinic_active_session');
    setUser(null);
    navigate('/');
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background-light dark:bg-background-dark">
      <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-xs font-black uppercase tracking-widest text-slate-400">Loading Backend...</p>
    </div>
  );

  return (
    <div className="min-h-screen max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl relative overflow-x-hidden font-sans">
      <Routes>
        <Route path="/" element={!user ? <LoginScreen onAuthSuccess={handleAuthAction} /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={user ? <DashboardScreen user={user} /> : <Navigate to="/" />} />
        <Route path="/nearby" element={user ? <NearbyClinicsScreen /> : <Navigate to="/" />} />
        <Route path="/hospital/:id" element={user ? <HospitalProfileScreen /> : <Navigate to="/" />} />
        <Route path="/book/:hospitalId/:department" element={user ? <BookAppointmentScreen /> : <Navigate to="/" />} />
        <Route path="/doctor/:id" element={user ? <DoctorProfileScreen user={user} /> : <Navigate to="/" />} />
        <Route path="/token/:appointmentId" element={user ? <TokenScreen /> : <Navigate to="/" />} />
        <Route path="/live-queue" element={user ? <LiveQueueScreen user={user} /> : <Navigate to="/" />} />
        <Route path="/video-call/:appointmentId" element={user ? <VideoCallScreen user={user} /> : <Navigate to="/" />} />
        <Route path="/message/:doctorId" element={user ? <MessageClinicScreen user={user} /> : <Navigate to="/" />} />
        <Route path="/notifications" element={user ? <NotificationsScreen /> : <Navigate to="/" />} />
        <Route path="/symptom-check" element={user ? <SymptomCheckScreen /> : <Navigate to="/" />} />
        <Route path="/ai-chat" element={user ? <AIChatScreen /> : <Navigate to="/" />} />
        <Route path="/profile" element={user ? (
          <ProfileScreen user={user} onUpdate={(u) => setUser(u)} darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} onLogout={handleLogout} />
        ) : <Navigate to="/" />} />
      </Routes>

      {user && !location.pathname.includes('/video-call') && !location.pathname.includes('/message') && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 flex justify-around py-4 pb-8 z-50">
          <NavItem icon="home" label="Home" active={location.pathname === '/dashboard'} onClick={() => navigate('/dashboard')} />
          <NavItem icon="smart_toy" label="AI Help" active={location.pathname === '/ai-chat'} onClick={() => navigate('/ai-chat')} />
          <NavItem icon="format_list_numbered" label="Queue" active={location.pathname === '/live-queue'} onClick={() => navigate('/live-queue')} />
          <NavItem icon="person" label="Profile" active={location.pathname === '/profile'} onClick={() => navigate('/profile')} />
        </nav>
      )}
    </div>
  );
};

const NavItem: React.FC<{ icon: string, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1.5 transition-all active:scale-90 ${active ? 'text-primary' : 'text-slate-400'}`}>
    <span className="material-symbols-outlined text-[24px]">{icon}</span>
    <span className={`text-[11px] font-bold tracking-tight ${active ? 'opacity-100' : 'opacity-70'}`}>{label}</span>
  </button>
);

export default App;
