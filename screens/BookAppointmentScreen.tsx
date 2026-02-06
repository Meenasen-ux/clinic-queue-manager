
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DOCTORS, HOSPITALS } from '../constants';

const BookAppointmentScreen: React.FC = () => {
  const { hospitalId, department } = useParams<{ hospitalId: string, department: string }>();
  const navigate = useNavigate();
  const hospital = HOSPITALS.find(h => h.id === hospitalId);

  const filteredDoctors = DOCTORS.filter(doc => 
    doc.hospitalId === hospitalId && doc.specialty === department
  );

  return (
    <div className="pb-32 bg-slate-50 dark:bg-background-dark min-h-screen">
      <header className="p-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-20">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800">
            <span className="material-symbols-outlined font-black">arrow_back</span>
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight">{department}</h1>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{hospital?.name}</p>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-black tracking-tight">Available Specialists</h2>
          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {filteredDoctors.length} Online
          </span>
        </div>

        <div className="space-y-4">
          {filteredDoctors.map((doc) => (
            <div 
              key={doc.id}
              onClick={() => navigate(`/doctor/${doc.id}`)}
              className="group p-5 bg-white dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none active:scale-[0.98] transition-all cursor-pointer flex gap-5"
            >
              <div className="relative shrink-0">
                <div 
                  className="size-24 rounded-[24px] bg-center bg-cover shadow-inner" 
                  style={{ backgroundImage: `url(${doc.imageUrl})` }}
                />
                <div className="absolute -bottom-1 -right-1 size-7 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900 flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-[10px] font-black">check</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-1 text-primary text-[10px] font-black uppercase tracking-wider mb-1">
                  <span className="material-symbols-outlined text-sm fill-1">star</span>
                  {doc.rating} ({doc.reviews} reviews)
                </div>
                <h3 className="text-lg font-black leading-tight text-slate-900 dark:text-white mb-1">{doc.name}</h3>
                <p className="text-xs text-slate-500 font-medium mb-3">{doc.experience} years experience</p>
                
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-lg text-[9px] font-black uppercase tracking-widest border border-slate-100 dark:border-slate-700">
                    Next: {doc.availability[0]}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filteredDoctors.length === 0 && (
            <div className="py-20 text-center space-y-4 opacity-50">
              <span className="material-symbols-outlined text-6xl text-slate-300">person_off</span>
              <p className="text-slate-500 font-black uppercase text-xs tracking-widest">No specialists available in this department right now.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookAppointmentScreen;
