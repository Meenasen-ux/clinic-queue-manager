
import React from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

const TokenScreen: React.FC = () => {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { doctor, time } = location.state || {};

  if (!doctor) return <div className="p-20 text-center font-bold">Booking Session Expired</div>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-slate-50 dark:bg-background-dark animate-in fade-in duration-500">
      <div className="w-full max-w-sm space-y-8">
        <div className="bg-white dark:bg-slate-900 rounded-[48px] p-10 shadow-2xl border border-slate-100 dark:border-slate-800 text-center relative overflow-hidden ring-1 ring-primary/10">
          <div className="absolute top-0 left-0 right-0 h-2 bg-primary" />
          
          <div className="mb-8">
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-4">Confirmed Token</p>
            <div className="inline-flex size-32 rounded-[40px] bg-primary/10 items-center justify-center text-primary text-6xl font-black mb-4 shadow-inner">
              #42
            </div>
            <h2 className="text-2xl font-black tracking-tight">{doctor.name}</h2>
            <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">{doctor.specialty} • Today, {time}</p>
          </div>

          <div className="flex justify-between items-center p-6 bg-slate-950 rounded-3xl text-white mb-8">
            <div className="text-left">
              <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">Queue Status</p>
              <p className="text-xl font-black text-primary italic">In 18 mins</p>
            </div>
            <span className="material-symbols-outlined text-3xl text-primary animate-pulse">qr_code_2</span>
          </div>

          <div className="space-y-2 text-center">
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-relaxed">
              Ticket ID: {appointmentId}<br/>
              Please arrive 5 mins before your turn.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => navigate('/live-queue')}
            className="w-full py-5 bg-slate-950 dark:bg-white dark:text-slate-950 text-white rounded-[28px] font-black text-lg shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <span className="material-symbols-outlined">track_changes</span>
            Track Live Queue
          </button>
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full py-4 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-primary transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default TokenScreen;
