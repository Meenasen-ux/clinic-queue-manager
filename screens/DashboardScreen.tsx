
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApiService } from '../api';
import { Appointment } from '../types';

interface DashboardProps {
  user: any;
}

const DashboardScreen: React.FC<DashboardProps> = ({ user }) => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const data = await ApiService.getUserAppointments(user.id);
      setAppointments(data.filter(a => a.status === 'upcoming'));
      setLoading(false);
    };
    loadData();
  }, [user.id]);

  const activeAppt = appointments[appointments.length - 1];

  return (
    <div className="pb-24 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <header className="flex items-center p-6 sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-10 justify-between border-b border-slate-100 dark:border-slate-800/50">
        <div className="flex items-center gap-3">
          <div 
            className="size-11 rounded-full border-2 border-primary bg-center bg-cover shadow-sm"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDz01o1gP_EoEENe0VRkaJPej8zVNMeaPwGdH5QStpRchAiKG6Envnzilk-NzS2qMTwFQg0cAYIiCez4Ds8iMoWy7ERQ6-RfHR2nl57zI07veCAqVcH4muCcrGH954PtznMYnU5f7RrtQtWshTLHV4wlwMyO-9n2R9bnoWrSLcM33-wlMnhthGnE-cbTdhTUJvZ1TfoBc4zdyS6XqhCawKwQJjSwei4huB5YdT9RXrHZcQibpKwdsOJmbbpK1uj7Mb8Q_88AtDhl8vC")' }}
          />
          <div>
            <h2 className="text-lg font-black tracking-tight leading-none">Hi, {user.name.split(' ')[0]}</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Patient ID: #8821</p>
          </div>
        </div>
        <button 
          onClick={() => navigate('/notifications')}
          className="size-11 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-sm text-slate-400 border border-slate-100 dark:border-slate-700 relative active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-2xl">notifications</span>
          <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>
        </button>
      </header>

      <div className="px-6 py-4 space-y-6">
        <div className="p-1 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-xl shadow-blue-500/10">
          <div className="bg-white dark:bg-slate-900 rounded-[22px] p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined fill-1">smart_toy</span>
              <p className="text-[10px] font-black uppercase tracking-[0.2em]">Medical Intelligence</p>
            </div>
            <h3 className="text-2xl font-black tracking-tight leading-none">How are you feeling?</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              Check your symptoms or chat with our AI to find the right specialist.
            </p>
            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => navigate('/ai-chat')}
                className="flex-1 py-3.5 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-transform"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                Start Chat
              </button>
              <button 
                onClick={() => navigate('/symptom-check')}
                className="flex-1 py-3.5 bg-slate-900 dark:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 active:scale-95 transition-transform"
              >
                <span className="material-symbols-outlined text-lg">photo_camera</span>
                Symptom Scan
              </button>
            </div>
          </div>
        </div>

        {activeAppt ? (
          <div className="rounded-[32px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl p-7 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <span className="material-symbols-outlined text-[120px]">hourglass_empty</span>
            </div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-[10px] font-black text-primary uppercase tracking-[0.25em] mb-2">My Active Token</p>
                <h1 className="text-5xl font-black tracking-tighter">#{activeAppt.tokenNumber}</h1>
              </div>
              <div className="p-4 bg-primary/5 rounded-2xl text-primary border border-primary/10">
                <span className="material-symbols-outlined text-3xl">qr_code_scanner</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mb-6 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl w-fit">
              <div className="size-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="text-xs font-bold text-slate-500">Currently serving: <span className="text-slate-900 dark:text-white">#{Math.max(1, activeAppt.tokenNumber - 3)}</span></p>
            </div>
            <button 
              onClick={() => navigate('/live-queue')}
              className="w-full py-4 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white rounded-[20px] font-black text-sm hover:brightness-95 transition-all flex items-center justify-center gap-2 active:scale-[0.98] border border-slate-100 dark:border-slate-700"
            >
              <span className="material-symbols-outlined text-xl">track_changes</span>
              Live Queue Tracking
            </button>
          </div>
        ) : (
          <div 
            onClick={() => navigate('/nearby')} 
            className="p-8 rounded-[40px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl flex flex-row items-center gap-6 cursor-pointer active:scale-[0.98] transition-all group"
          >
            <div className="size-20 rounded-[28px] bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-5xl">add_circle</span>
            </div>
            <div>
              <p className="text-[12px] font-black uppercase tracking-[0.25em] text-slate-400 mb-1">Queue</p>
              <p className="text-2xl font-black">Join a Queue</p>
              <p className="text-xs text-slate-500 font-medium mt-1">Book your doctor instantly</p>
            </div>
          </div>
        )}

        <section className="pt-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-black tracking-tight">Backend Status</h3>
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Connected</span>
          </div>
          {loading ? (
            <div className="space-y-3 animate-pulse">
               <div className="h-20 bg-slate-100 dark:bg-slate-800 rounded-2xl"></div>
            </div>
          ) : appointments.length > 0 ? (
            <div className="space-y-3">
              {appointments.slice(0, 2).map(appt => (
                <div key={appt.id} onClick={() => navigate(`/token/${appt.id}`)} className="flex items-center gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm active:scale-[0.98] transition-all cursor-pointer">
                  <div className="size-12 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">medical_services</span>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-black text-sm truncate leading-tight mb-1">{appt.doctorSpecialty}</p>
                    <p className="text-[11px] text-slate-500 font-bold truncate uppercase tracking-wider">{appt.doctorName}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-black text-xs text-primary">{appt.time}</p>
                    <p className="text-[10px] text-slate-400 font-bold">Today</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-xs text-slate-400 py-4 font-bold uppercase tracking-widest">No recent appointments</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default DashboardScreen;
