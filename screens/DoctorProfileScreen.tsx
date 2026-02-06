
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ApiService } from '../api';
import { User, Doctor } from '../types';

interface DoctorProfileProps {
  user: User;
}

const DoctorProfileScreen: React.FC<DoctorProfileProps> = ({ user }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [apptType, setApptType] = useState<'in-person' | 'video'>('in-person');
  const [showConfirmDrawer, setShowConfirmDrawer] = useState(false);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    const fetchDoc = async () => {
      if (id) {
        const data = await ApiService.getDoctorById(id);
        setDoctor(data);
      }
      setLoading(false);
    };
    fetchDoc();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
      <div className="animate-spin material-symbols-outlined text-primary text-4xl">progress_activity</div>
    </div>
  );

  if (!doctor) return <div className="p-20 text-center font-bold">Doctor not found</div>;

  const handleFinalConfirm = async () => {
    if (!selectedTime) return;
    setIsBooking(true);

    try {
      const appt = await ApiService.createAppointment({
        userId: user.id,
        doctorId: doctor.id,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        hospitalId: doctor.hospitalId,
        hospitalName: "Central Medical",
        time: selectedTime,
        type: apptType
      });

      setIsBooking(false);
      navigate(`/token/${appt.id}`, { state: { doctor, time: selectedTime, token: appt.tokenNumber } });
    } catch (err) {
      alert("Booking failed. Please try another slot.");
      setIsBooking(false);
    }
  };

  return (
    <div className="pb-40 bg-slate-50 dark:bg-background-dark min-h-screen relative">
      {showConfirmDrawer && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-t-[48px] p-8 shadow-2xl animate-in slide-in-from-bottom duration-500">
            <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto mb-8" />
            <h3 className="text-2xl font-black mb-2 tracking-tight">Visit Preference</h3>
            <p className="text-sm text-slate-500 font-medium mb-8">How would you like to consult?</p>
            
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl mb-10">
              <button 
                onClick={() => setApptType('in-person')}
                className={`flex-1 py-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${apptType === 'in-person' ? 'bg-white dark:bg-slate-700 shadow-md text-primary' : 'text-slate-400'}`}
              >
                <span className="material-symbols-outlined text-sm">home_health</span> Clinic
              </button>
              <button 
                onClick={() => setApptType('video')}
                className={`flex-1 py-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${apptType === 'video' ? 'bg-white dark:bg-slate-700 shadow-md text-primary' : 'text-slate-400'}`}
              >
                <span className="material-symbols-outlined text-sm">videocam</span> Video
              </button>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setShowConfirmDrawer(false)} className="flex-1 py-5 bg-slate-100 dark:bg-slate-800 rounded-3xl font-black text-slate-500">Cancel</button>
              <button onClick={handleFinalConfirm} disabled={isBooking} className="flex-[2] py-5 bg-primary text-white rounded-3xl font-black shadow-xl active:scale-95 flex items-center justify-center gap-2">
                {isBooking ? <span className="animate-spin material-symbols-outlined">progress_activity</span> : <span>Confirm Booking</span>}
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
        <button onClick={() => navigate(-1)} className="size-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-slate-800"><span className="material-symbols-outlined font-black">arrow_back</span></button>
        <h1 className="text-xl font-black tracking-tighter uppercase italic">Physician</h1>
        <button onClick={() => navigate(`/message/${doctor.id}`)} className="size-12 flex items-center justify-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-primary"><span className="material-symbols-outlined font-black">forum</span></button>
      </header>

      <div className="p-6 space-y-8">
        <div className="flex flex-col items-center text-center">
          <div className="size-40 rounded-[48px] border-4 border-primary/20 bg-center bg-cover shadow-2xl mb-6" style={{ backgroundImage: `url(${doctor.imageUrl})` }} />
          <h1 className="text-3xl font-black tracking-tight mb-2">{doctor.name}</h1>
          <p className="text-primary font-bold text-sm uppercase tracking-widest">{doctor.specialty} Specialist</p>
        </div>

        <section className="grid grid-cols-3 gap-3">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 text-center"><p className="text-xl font-black">{doctor.experience}y</p><p className="text-[8px] font-black text-slate-400 uppercase">Exp</p></div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 text-center"><p className="text-xl font-black">{doctor.rating}</p><p className="text-[8px] font-black text-slate-400 uppercase">Rate</p></div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 text-center"><p className="text-xl font-black">${doctor.consultationFee}</p><p className="text-[8px] font-black text-slate-400 uppercase">Fee</p></div>
        </section>

        <section className="space-y-6">
          <h3 className="text-xl font-black tracking-tight">Available Slots</h3>
          <div className="grid grid-cols-2 gap-4">
            {doctor.availability.map((time) => (
              <button key={time} onClick={() => setSelectedTime(time)} className={`py-5 rounded-full border-2 transition-all font-black text-sm ${selectedTime === time ? 'border-primary bg-primary/5 text-primary' : 'border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-400'}`}>{time}</button>
            ))}
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border-t border-slate-100 dark:border-slate-800 z-50">
        <button onClick={() => selectedTime && setShowConfirmDrawer(true)} disabled={!selectedTime} className={`w-full py-5 rounded-[28px] font-black text-lg flex items-center justify-center gap-3 transition-all ${selectedTime ? 'bg-primary text-white shadow-xl active:scale-95' : 'bg-slate-100 dark:bg-slate-800 text-slate-300'}`}>
          <span>{selectedTime ? 'Proceed to Book' : 'Select a Slot'}</span>
          <span className="material-symbols-outlined font-black">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default DoctorProfileScreen;
