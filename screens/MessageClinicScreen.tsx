
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";
import { DOCTORS } from '../constants';

const MessageClinicScreen: React.FC<{ user: any }> = ({ user }) => {
  const navigate = useNavigate();
  const { doctorId } = useParams();
  const doctor = DOCTORS.find(d => d.id === doctorId);
  const [messages, setMessages] = useState<any[]>([
    { role: 'doctor', text: `Hi ${user.name.split(' ')[0]}, this is Dr. ${doctor?.name.split(' ')[1]}'s office. How can we help?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;
    const msg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'patient', text: msg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({
          role: m.role === 'patient' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })), { role: 'user', parts: [{ text: msg }] }],
        config: { systemInstruction: `You are the receptionist for Dr. ${doctor?.name}. Be professional and helpful.` }
      });
      setMessages(prev => [...prev, { role: 'doctor', text: response.text }]);
    } catch {
      setMessages(prev => [...prev, { role: 'doctor', text: "One moment, searching for doctor's update..." }]);
    } finally { setIsTyping(false); }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-slate-950">
      <header className="p-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800"><span className="material-symbols-outlined">arrow_back</span></button>
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${doctor?.imageUrl})` }} />
          <div><h1 className="text-sm font-black">{doctor?.name}</h1><p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Office Messaging</p></div>
        </div>
      </header>
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'patient' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm font-medium ${m.role === 'patient' ? 'bg-primary text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-tl-none'}`}>{m.text}</div>
          </div>
        ))}
        {isTyping && <div className="text-[10px] font-bold text-slate-400 animate-pulse ml-2 uppercase tracking-widest">Office typing...</div>}
      </div>
      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pb-10">
        <div className="flex gap-3">
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl px-5 py-4 text-sm font-bold" placeholder="Ask a question..." />
          <button onClick={sendMessage} className="size-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl active:scale-90 transition-transform"><span className="material-symbols-outlined">send</span></button>
        </div>
      </div>
    </div>
  );
};

export default MessageClinicScreen;
