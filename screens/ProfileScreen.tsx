
import React from 'react';
import { PAST_APPOINTMENTS } from '../constants';
import { User } from '../types';

// Fix: Added onUpdate to ProfileScreenProps and correctly typed user prop to satisfy App.tsx usage and improve type safety.
interface ProfileScreenProps {
  user: User;
  onUpdate: (u: User) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, darkMode, toggleDarkMode, onLogout }) => {
  return (
    <div className="pb-32">
      <header className="p-4 flex items-center justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10 border-b border-slate-100 dark:border-slate-800">
        <div className="size-10"></div>
        <h1 className="text-lg font-bold">Account</h1>
        <button className="size-10 flex items-center justify-center rounded-xl bg-white dark:bg-slate-900 shadow-sm">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      <div className="p-6 text-center space-y-4">
        <div className="relative inline-block">
          <div 
            className="size-32 rounded-full border-4 border-primary/20 bg-center bg-cover mx-auto shadow-2xl" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBmvDbKL9NvhefgfezjwC4h8cTmRlhF1zQNAGMk6qhs3UO2wRjCRdkgkMkVeKoLMdH-zGjbOrHsXWj7Os934HuQ7du1lw5qPlbeUg9djbgUat4AeXAIqO5N0sPJkhKhO4yHuibHCdX1SHhfEVJ5-yoZx2rZFOpNtvik0h92cnHsvNTKmSyJZdUqPkzONF0jdp1fUMmKZt1kttSDhaytVyqpDBfwHUIyW6m-oPpbh2zwPsrBYz8CD1Bs5l9QiNbWqpYAj3nPUoDlLtpE")' }}
          />
          <div className="absolute bottom-0 right-0 size-8 rounded-full bg-emerald-500 border-4 border-white dark:border-background-dark flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-sm">verified</span>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-black">{user.name}</h2>
          <p className="text-slate-500 font-medium text-sm">{user.phone}</p>
          <div className="mt-2 inline-flex px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest">
            Member Since {user.memberSince}
          </div>
        </div>
      </div>

      <div className="px-4 space-y-8">
        <section>
          <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
          <div className="grid grid-cols-3 gap-3">
            <StatBox label="Blood" value={user.bloodType} />
            <StatBox label="Visits" value="1" />
            <StatBox label="Docs" value="1" />
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Appointment History</h3>
            <button className="text-primary text-xs font-bold uppercase">Archive</button>
          </div>
          <div className="space-y-3">
            {PAST_APPOINTMENTS.map(ap => (
              <div key={ap.id} className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:scale-[0.98] transition-transform">
                <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">event_note</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm leading-tight">{ap.doctorSpecialty}</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">{ap.doctorName} • {ap.date}</p>
                </div>
                <span className="material-symbols-outlined text-slate-300">chevron_right</span>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-8">
          <h3 className="text-lg font-bold mb-4">App Preferences</h3>
          <div className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
            <SettingRow 
              icon="dark_mode" 
              label="Appearance" 
              toggle 
              active={darkMode} 
              onToggle={toggleDarkMode} 
            />
            <SettingRow 
              icon="notifications" 
              label="Push Notifications" 
              toggle 
              active={true} 
            />
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 p-4 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors active:scale-95"
            >
              <span className="material-symbols-outlined">power_settings_new</span>
              <span className="font-bold text-sm">Log Out Securely</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

const StatBox: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm text-center">
    <p className="text-2xl font-black text-primary leading-none">{value}</p>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{label}</p>
  </div>
);

const SettingRow: React.FC<{ icon: string, label: string, toggle?: boolean, active?: boolean, onToggle?: () => void }> = ({ icon, label, toggle, active, onToggle }) => (
  <div className="flex items-center justify-between p-4 border-b border-slate-50 dark:border-slate-800 last:border-0">
    <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-slate-400">{icon}</span>
      <span className="text-sm font-bold">{label}</span>
    </div>
    {toggle && (
      <button 
        onClick={onToggle}
        className={`w-12 h-6 rounded-full p-1 transition-colors relative ${active ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
      >
        <div className={`size-4 bg-white rounded-full shadow-sm transition-transform ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
      </button>
    )}
  </div>
);

export default ProfileScreen;
