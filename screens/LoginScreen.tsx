
import React, { useState } from 'react';

interface LoginScreenProps {
  onAuthSuccess: (user: any) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onAuthSuccess }) => {
  const [view, setView] = useState<'login' | 'signup'>('signup');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const newUser = { name, phone, memberSince: new Date().getFullYear(), bloodType: 'O+' };
      onAuthSuccess(newUser);
      setLoading(false);
    }, 1000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onAuthSuccess({ name: 'Returning Patient', phone, memberSince: 2023, bloodType: 'A+' });
      setLoading(false);
    }, 800);
  };

  const handleSocial = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      onAuthSuccess({ name: `${provider} User`, phone: 'verified', memberSince: 2024, bloodType: 'N/A' });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-screen px-7 py-12 bg-white dark:bg-slate-950 font-sans">
      <div className="flex-1 max-w-sm mx-auto w-full flex flex-col justify-center">
        {/* Simplified Header */}
        <header className="text-center mb-12">
          <div className="size-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-5 border border-blue-100 dark:border-blue-800 shadow-sm">
            <span className="material-symbols-outlined text-3xl">medical_services</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Clinic Queue</h2>
          <p className="text-sm text-slate-400 font-medium">Safe & Professional Healthcare</p>
        </header>

        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
            {view === 'signup' ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            {view === 'signup' 
              ? 'Join our digital queue system to save time.' 
              : 'Sign in to access your appointment status.'}
          </p>
        </div>

        <form onSubmit={view === 'signup' ? handleSignup : handleLogin} className="space-y-6">
          {view === 'signup' && (
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">Full Name</label>
              <div className="relative group">
                <div className="absolute left-0 top-0 bottom-0 w-14 flex items-center justify-center text-slate-300 group-focus-within:text-primary transition-colors pointer-events-none">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <input 
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-14 pr-4 py-4.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 focus:bg-white dark:focus:bg-slate-950 focus:border-primary outline-none transition-all font-semibold text-slate-900 dark:text-white placeholder:text-slate-300"
                  placeholder="Enter your name"
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">Phone Number</label>
            <div className="relative group">
              <div className="absolute left-0 top-0 bottom-0 w-14 flex items-center justify-center text-slate-300 group-focus-within:text-primary transition-colors pointer-events-none">
                <span className="material-symbols-outlined">call</span>
              </div>
              <input 
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-14 pr-4 py-4.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 focus:bg-white dark:focus:bg-slate-950 focus:border-primary outline-none transition-all font-semibold text-slate-900 dark:text-white placeholder:text-slate-300" 
                placeholder="0000 0000" 
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-base"
          >
            {loading ? (
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
            ) : (
              <>
                <span>{view === 'signup' ? 'Create Account' : 'Sign In'}</span>
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </>
            )}
          </button>
        </form>

        <div className="flex items-center gap-4 py-10">
          <div className="h-[1px] flex-1 bg-slate-100 dark:bg-slate-800"></div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Or Continue With</span>
          <div className="h-[1px] flex-1 bg-slate-100 dark:bg-slate-800"></div>
        </div>

        {/* Social Buttons - Icon Only (using SVG to avoid weird writings) */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          <button 
            onClick={() => handleSocial('Google')}
            className="flex items-center justify-center py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all shadow-sm group"
          >
            <svg className="size-6 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335"/>
            </svg>
          </button>
          <button 
            onClick={() => handleSocial('Apple')}
            className="flex items-center justify-center py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:bg-slate-50 active:scale-95 transition-all shadow-sm group"
          >
            <svg className="size-6 dark:fill-white fill-slate-900 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path d="M17.05 20.28c-.96.95-2.18 2.04-3.51 2.04-1.28 0-1.74-.78-3.26-.78-1.52 0-2.04.76-3.26.78-1.33.02-2.65-1.25-3.62-2.2-1.99-1.95-3.5-5.5-3.5-8.83 0-5.45 3.54-8.32 6.94-8.32 1.83 0 3.35.9 4.35.9.99 0 2.89-.9 5.03-.9 1.76.03 3.99.71 5.38 2.76-3.68 2.1-3.08 6.7 0 8.04-.96 2.45-2.58 5.6-4.55 7.61zM14.92 4.14C14.92 1.74 13.06 0 10.82 0c-.06 2.4 1.95 4.14 4.1 4.14z"/>
            </svg>
          </button>
        </div>

        <button 
          onClick={() => setView(view === 'signup' ? 'login' : 'signup')}
          className="w-full text-center text-sm font-bold text-slate-500 dark:text-slate-400 py-3 hover:text-primary transition-colors"
        >
          {view === 'signup' ? 'Already have an account? Sign In' : "New patient? Create an account"}
        </button>
      </div>

      <footer className="mt-auto text-center pt-8 opacity-40">
        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.25em]">
          Secure Medical Access System
        </p>
      </footer>
    </div>
  );
};

export default LoginScreen;
