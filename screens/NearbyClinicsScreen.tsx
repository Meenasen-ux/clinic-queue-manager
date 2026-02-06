
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DOCTORS, HOSPITALS } from '../constants';

const DEPARTMENTS = [
  'Pediatrics',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'General Medicine',
  'Ophthalmology',
  'Gastroenterology'
];

const NearbyClinicsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('Pediatrics');
  const [isDeptMenuOpen, setIsDeptMenuOpen] = useState(false);

  // Filter doctors based on search and selected department
  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = doc.specialty === selectedDept;
    return matchesSearch && matchesDept;
  });

  const getHospitalName = (hospitalId: string) => {
    return HOSPITALS.find(h => h.id === hospitalId)?.name || 'Private Practice';
  };

  return (
    <div className="min-h-screen bg-white dark:bg-background-dark pb-32">
      <header className="p-8 bg-white dark:bg-slate-900 sticky top-0 z-30 shadow-none border-b border-slate-50 dark:border-slate-800">
        <div className="flex items-center gap-5 mb-8">
          <button 
            onClick={() => navigate(-1)} 
            className="size-11 flex items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800 transition-all active:scale-90 shadow-sm"
          >
            <span className="material-symbols-outlined font-black">arrow_back</span>
          </button>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Search Nearby</h1>
        </div>

        <div className="space-y-4 max-w-sm mx-auto">
          {/* Search Input - Clean Pill Style (Centered Placeholder) */}
          <div className="relative group">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Hospital name or street..."
              className="w-full px-8 py-4.5 rounded-full border-2 border-blue-50/50 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900 focus:bg-white focus:border-primary/30 outline-none transition-all font-bold text-sm text-center shadow-sm placeholder:text-slate-300 dark:placeholder:text-slate-700"
            />
          </div>

          {/* Department Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsDeptMenuOpen(!isDeptMenuOpen)}
              className="w-full flex items-center justify-between px-8 py-4.5 rounded-full border-2 border-blue-50/50 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-bold shadow-sm active:scale-[0.99] transition-all"
            >
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                <svg className="size-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/>
                </svg>
                <span className="font-black text-slate-900 dark:text-white">{selectedDept}</span>
              </div>
              <span className={`material-symbols-outlined transition-transform duration-300 text-slate-200 text-3xl ${isDeptMenuOpen ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>

            {/* Dropdown Menu Overlay */}
            {isDeptMenuOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40 bg-black/5 backdrop-blur-[2px]" 
                  onClick={() => setIsDeptMenuOpen(false)}
                />
                <div className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[32px] shadow-2xl py-3 z-50 max-h-[340px] overflow-y-auto no-scrollbar animate-in fade-in zoom-in-95 duration-200">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept}
                      onClick={() => {
                        setSelectedDept(dept);
                        setIsDeptMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-4 px-8 py-4 text-left transition-colors ${
                        selectedDept === dept 
                          ? 'bg-primary/5 text-primary font-black' 
                          : 'text-slate-600 dark:text-slate-400 font-bold hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="material-symbols-outlined text-xl">
                        {getDeptIcon(dept)}
                      </span>
                      <span className="text-sm">{dept}</span>
                      {selectedDept === dept && (
                        <span className="material-symbols-outlined ml-auto text-sm text-primary">check_circle</span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Specialist List Area - Redesigned to match screenshot */}
      <div className="px-8 pt-10 space-y-8">
        <div className="flex justify-start px-2">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.35em] opacity-80">
            {filteredDoctors.length} Specialists Found
          </p>
        </div>

        <div className="space-y-10">
          {filteredDoctors.map((doc) => (
            <div 
              key={doc.id}
              onClick={() => navigate(`/doctor/${doc.id}`)}
              className="group relative bg-white dark:bg-slate-900 rounded-[50px] p-7 border border-slate-50 dark:border-slate-800 shadow-2xl shadow-slate-200/40 dark:shadow-none active:scale-[0.97] transition-all cursor-pointer flex items-center gap-6"
            >
              {/* Doctor Avatar + Online Status Indicator */}
              <div className="relative shrink-0">
                <div 
                  className="size-28 rounded-full bg-center bg-cover bg-slate-50 border-2 border-slate-50 dark:border-slate-800 shadow-md" 
                  style={{ backgroundImage: `url(${doc.imageUrl})` }}
                />
                <div className="absolute bottom-1 right-1 size-8 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900 flex items-center justify-center text-white shadow-sm ring-1 ring-emerald-500/20">
                  <div className="size-2 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>

              {/* Doctor Info Body */}
              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white leading-tight truncate tracking-tight">
                    {doc.name}
                  </h3>
                  <div className="bg-blue-50/80 dark:bg-primary/10 px-4 py-1.5 rounded-2xl shrink-0">
                    <span className="text-[13px] font-black text-primary">{doc.rating}</span>
                  </div>
                </div>
                
                <p className="text-[15px] text-slate-400 font-bold mb-6 tracking-tight">
                  {getHospitalName(doc.hospitalId)}
                </p>

                {/* Bottom Stats & Action */}
                <div className="flex items-center gap-10">
                  <span className="text-[11px] font-black text-slate-300 uppercase tracking-[0.2em] whitespace-nowrap">
                    {doc.experience}Y Exp
                  </span>
                  <span className="text-[11px] font-black text-primary uppercase tracking-[0.2em] whitespace-nowrap">
                    View Profile
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filteredDoctors.length === 0 && (
            <div className="py-24 text-center space-y-4">
              <div className="size-20 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto text-slate-200">
                <span className="material-symbols-outlined text-4xl">person_search</span>
              </div>
              <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.3em]">No {selectedDept} Found</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedDept('Pediatrics'); }}
                className="text-primary font-black uppercase tracking-widest text-[10px] underline underline-offset-4"
              >
                Reset Selection
              </button>
            </div>
          )}
        </div>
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
    case 'General Medicine': return 'medical_services';
    case 'Ophthalmology': return 'visibility';
    case 'Gastroenterology': return 'stomach';
    default: return 'medical_services';
  }
};

export default NearbyClinicsScreen;
