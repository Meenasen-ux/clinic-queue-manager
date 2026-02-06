
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GoogleGenAI, Modality } from '@google/genai';

interface VideoCallScreenProps {
  user: any;
}

const VideoCallScreen: React.FC<VideoCallScreenProps> = ({ user }) => {
  const navigate = useNavigate();
  const { appointmentId } = useParams();
  const [status, setStatus] = useState<'connecting' | 'live' | 'ended'>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sessionRef = useRef<any>(null);

  useEffect(() => {
    const startCall = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
        if (videoRef.current) videoRef.current.srcObject = stream;
        
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const sessionPromise = ai.live.connect({
          model: 'gemini-2.5-flash-native-audio-preview-12-2025',
          callbacks: {
            onopen: () => setStatus('live'),
            onmessage: async (msg) => { console.log("AI message received"); },
            onerror: (e) => console.error("Live Error", e),
            onclose: () => setStatus('ended'),
          },
          config: {
            responseModalities: [Modality.AUDIO],
            systemInstruction: "You are a friendly and professional doctor. The patient is calling for a check-up. Ask about symptoms, be empathetic, and provide health tips."
          }
        });
        sessionRef.current = await sessionPromise;
      } catch (err) {
        console.error("Camera/Mic access denied", err);
        navigate(-1);
      }
    };
    startCall();
    return () => {
      if (sessionRef.current) sessionRef.current.close();
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-slate-950 z-[100] flex flex-col text-white">
      <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-center z-10 bg-gradient-to-b from-black/60 to-transparent">
        <div className="flex items-center gap-3">
          <div className="size-3 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-sm font-black uppercase tracking-[0.2em]">{status === 'connecting' ? 'Connecting...' : 'Live Consult'}</span>
        </div>
        <p className="text-xs font-bold opacity-50"># {appointmentId}</p>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
        
        <div className="absolute bottom-32 right-6 size-44 rounded-3xl bg-slate-900 border-2 border-white/10 shadow-2xl overflow-hidden flex flex-col items-center justify-center gap-3">
           <span className="material-symbols-outlined text-4xl text-primary animate-pulse">smart_toy</span>
           <p className="text-[10px] font-black uppercase tracking-widest text-primary">Physician AI</p>
        </div>
      </div>

      <div className="p-10 pb-16 bg-gradient-to-t from-black to-transparent flex justify-around items-center">
        <button onClick={() => setIsMuted(!isMuted)} className={`size-16 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-red-500' : 'bg-white/10 hover:bg-white/20'}`}>
          <span className="material-symbols-outlined">{isMuted ? 'mic_off' : 'mic'}</span>
        </button>
        <button onClick={() => navigate('/dashboard')} className="size-20 rounded-3xl bg-red-600 flex items-center justify-center shadow-xl shadow-red-600/30 active:scale-95 transition-all">
          <span className="material-symbols-outlined text-4xl">call_end</span>
        </button>
        <button className="size-16 rounded-full bg-white/10 flex items-center justify-center"><span className="material-symbols-outlined">videocam_off</span></button>
      </div>
    </div>
  );
};

export default VideoCallScreen;
