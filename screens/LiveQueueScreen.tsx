
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// Fix: Changed non-existent DB import to ApiService from the api module
import { ApiService } from '../api';
import { Appointment, User } from '../types';

interface LiveQueueProps {
  user: User;
}

const LiveQueueScreen: React.FC<LiveQueueProps> = ({ user }) => {
  const navigate = useNavigate();
  const [appt, setAppt] = useState<Appointment | null>(null);

  useEffect(() => {
    // Fix: Refactored fetch logic to use ApiService and handle the async response for fetching appointments
    const fetchQueue = async () => {
      const all = await ApiService.getUserAppointments(user.id);
      const active = all.filter(a => a.status === 'upcoming');
      setAppt(active.length > 0 ? active[active.length - 1] : null);
    };
    fetchQueue();
    const interval = setInterval(fetchQueue, 5000);
    return () => clearInterval(interval);
  }, [user.id]);

  // Fix: Updated handleCancel to be asynchronous to correctly call ApiService.cancelAppointment
  const handleCancel = async () => {
    if (!appt) return;
    if (window.confirm(`Are you sure you want to cancel token #${appt.tokenNumber}?`)) {
      await ApiService.cancelAppointment(appt.id);
      setAppt(null);
    }
  };

  if (!appt) return (
    <div className="min-h-screen flex flex-col items-center justify-center p-10 text-center bg-white dark:bg-background-dark">
      <div className="size-28 rounded-full bg-slate-50 dark:bg-slate-800 text-slate-300 flex items-center justify-center mb-10 shadow-inner"><span className="material-symbols-outlined text-6xl">list_alt_off</span></div>
      <h2 className="text-4xl font-black mb-4 tracking-tighter">No Active Spot</h2>
      <button onClick={() => navigate('/nearby')} className="w-full py-6 bg-primary text-white rounded-[24px] font-black text-xl shadow-2xl active:scale-95">Book New Slot</button>
    </div>
  );

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <header className="p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
        <button onClick={() => navigate('/dashboard')} className="size-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm"><span className="material-symbols-outlined font-black">arrow_back</span></button>
        <h1 className="text-xl font-black tracking-tighter uppercase italic">Live Track</h1>
        <div className="size-12"></div>
      </header>

      <div className="p-6 space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-[40px] p-8 shadow-2xl border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-6 mb-10">
            <div className="size-18 rounded-[24px] bg-primary/10 flex items-center justify-center text-primary shadow-inner"><span className="material-symbols-outlined text-5xl">{appt.type === 'video' ? 'videocam' : 'medical_services'}</span></div>
            <div>
              <h2 className="text-2xl font-black leading-none mb-2">{appt.doctorName}</h2>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{appt.type === 'video' ? 'Virtual Waitlist' : 'Room 402'}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-10">
            <div className="p-6 rounded-[32px] bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 text-center flex flex-col justify-center">
              <p className="text-[10px] text-slate-400 font-black uppercase mb-2 tracking-[0.2em]">Token</p>
              <p className="text-5xl font-black">#{appt.tokenNumber}</p>
            </div>
            <div className="p-6 rounded-[32px] bg-primary text-white text-center shadow-2xl flex flex-col justify-center">
              <p className="text-[10px] text-white/60 font-black uppercase mb-2 tracking-[0.2em]">Serving</p>
              <p className="text-5xl font-black">#{Math.max(1, appt.tokenNumber - 3)}</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-6 bg-slate-950 rounded-[32px] text-white mb-10 shadow-xl shadow-slate-950/20">
            <div className="flex items-center gap-5">
              <div className="size-12 rounded-2xl bg-white/10 flex items-center justify-center text-primary"><span className="material-symbols-outlined text-3xl">hourglass_top</span></div>
              <div><p className="text-[9px] text-slate-500 font-black uppercase tracking-[0.3em] mb-1">Wait Time</p><p className="text-2xl font-black text-primary">~15m</p></div>
            </div>
            <div className="animate-bounce text-primary"><span className="material-symbols-outlined text-4xl">keyboard_double_arrow_up</span></div>
          </div>

          <div className="grid grid-cols-2 gap-5 mb-8">
            <button onClick={() => navigate(`/message/${appt.doctorId}`)} className="py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 font-bold text-xs flex items-center justify-center gap-2 active:scale-95"><span className="material-symbols-outlined text-sm">forum</span> Message Office</button>
            <button className="py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 font-bold text-xs flex items-center justify-center gap-2 active:scale-95"><span className="material-symbols-outlined text-sm">call</span> Call Clinic</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 pt-4">
          <button className="flex flex-col items-center justify-center gap-4 py-10 bg-white dark:bg-slate-900 rounded-[38px] border-2 border-slate-100 dark:border-slate-800 active:scale-95 transition-all">
            <div className="size-16 rounded-[24px] bg-primary/10 text-primary flex items-center justify-center shadow-inner"><span className="material-symbols-outlined text-3xl">calendar_month</span></div>
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">Reschedule</span>
          </button>
          <button onClick={handleCancel} className="flex flex-col items-center justify-center gap-4 py-10 bg-white dark:bg-slate-900 rounded-[38px] border-2 border-slate-100 dark:border-slate-800 active:scale-95 transition-all">
            <div className="size-16 rounded-[24px] bg-rose-50 text-rose-500 flex items-center justify-center shadow-inner"><span className="material-symbols-outlined text-3xl">event_busy</span></div>
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">Cancel</span>
          </button>
        </div>

        <button onClick={() => navigate(`/message/${appt.doctorId}`)} className="w-full py-6 bg-slate-950 dark:bg-white dark:text-slate-950 text-white rounded-[28px] font-black flex items-center justify-center gap-4 active:scale-[0.98] transition-all shadow-2xl">
          <span className="material-symbols-outlined text-2xl">forum</span>
          <span>Message Reception</span>
        </button>
      </div>
    </div>
  );
};

export default LiveQueueScreen;
