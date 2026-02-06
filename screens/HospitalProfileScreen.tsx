
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HOSPITALS } from '../constants';

const HospitalProfileScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const hospital = HOSPITALS.find(h => h.id === id);

  if (!hospital) return <div className="p-20 text-center font-bold">Facility Not Found</div>;

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <div className="relative h-64">
        <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: `url(${hospital.imageUrl})` }} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <button 
          onClick={() => navigate(-1)} 
          className="absolute top-6 left-6 size-12 flex items-center justify-center rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 text-white active:scale-90 transition-all"
        >
          <span className="material-symbols-outlined font-black">arrow_back</span>
        </button>
        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="text-3xl font-black text-white tracking-tight mb-2">{hospital.name}</h1>
          <p className="text-white/70 text-sm font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">location_on</span>
            {hospital.address}
          </p>
        </div>
      </div>

      <div className="p-6 -mt-8 relative z-10 bg-slate-50 dark:bg-background-dark rounded-t-[40px] space-y-8">
        <section className="grid grid-cols-3 gap-4">
          <FacilityStat icon="star" value={hospital.rating.toString()} label="Rating" />
          <FacilityStat icon="person" value="24/7" label="Hours" />
          <FacilityStat icon="verified" value="Gold" label="Status" />
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-black tracking-tight">Select Department</h2>
            <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Required Step</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {hospital.departments.map((dept) => (
              <button 
                key={dept}
                onClick={() => navigate(`/book/${hospital.id}/${dept}`)}
                className="p-6 bg-white dark:bg-slate-900 rounded-[32px] border-2 border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center gap-3 active:scale-95 transition-all group hover:border-primary"
              >
                <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                  <span className="material-symbols-outlined text-3xl">{getDeptIcon(dept)}</span>
                </div>
                <span className="text-xs font-black tracking-tight text-center">{dept}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="p-6 bg-primary/10 rounded-[32px] border border-primary/20 flex gap-4 items-center">
          <div className="size-12 rounded-2xl bg-primary text-slate-900 flex items-center justify-center">
            <span className="material-symbols-outlined">info</span>
          </div>
          <p className="text-xs font-bold text-slate-700 dark:text-slate-300 leading-relaxed">
            Choose a department to see available specialists and their current live wait times.
          </p>
        </section>
      </div>
    </div>
  );
};

const getDeptIcon = (dept: string) => {
  switch(dept) {
    case 'Cardiology': return 'favorite';
    case 'Pediatrics': return 'child_care';
    case 'Dermatology': return 'content_cut';
    case 'Orthopedics': return 'handyman';
    default: return 'medical_services';
  }
};

const FacilityStat: React.FC<{ icon: string, value: string, label: string }> = ({ icon, value, label }) => (
  <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 text-center shadow-sm">
    <p className="text-xl font-black leading-none mb-1">{value}</p>
    <div className="flex items-center justify-center gap-1 text-[8px] text-slate-400 font-black uppercase tracking-widest">
      <span className="material-symbols-outlined text-[10px]">{icon}</span>
      {label}
    </div>
  </div>
);

export default HospitalProfileScreen;
