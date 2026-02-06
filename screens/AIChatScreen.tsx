
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'ai';
  text: string;
}

const AIChatScreen: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: "Hello! I'm your AI health assistant. I can help answer medical questions or suggest the right doctor based on how you feel. What's on your mind?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom whenever messages or typing state changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })), {
          role: 'user',
          parts: [{ text: userMsg }]
        }],
        config: {
          systemInstruction: "You are a friendly and professional medical assistant. Provide helpful, safe health information. Always include a disclaimer that you are an AI and not a doctor. If the user mentions severe pain, difficulty breathing, or chest pain, urgently advise them to call emergency services or go to the nearest ER. Be concise."
        }
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "I'm having trouble understanding. Could you rephrase?" }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I encountered an error. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-background-dark overflow-hidden">
      {/* Fixed Header */}
      <header className="p-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 flex items-center gap-4 shrink-0 shadow-sm z-20">
        <button 
          onClick={() => navigate(-1)} 
          className="size-10 flex items-center justify-center rounded-2xl bg-slate-50 dark:bg-slate-800 active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined font-black">arrow_back</span>
        </button>
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
            <span className="material-symbols-outlined fill-1">smart_toy</span>
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight leading-none text-slate-900 dark:text-white">Health Assistant</h1>
            <p className="text-[9px] text-emerald-500 font-black uppercase tracking-widest mt-1 flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Secure & Private
            </p>
          </div>
        </div>
      </header>

      {/* Message Area */}
      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-5 space-y-6 no-scrollbar overscroll-contain"
        style={{ scrollBehavior: 'smooth' }}
      >
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
            <div className={`max-w-[88%] px-5 py-4 rounded-2xl text-[14px] font-medium leading-[1.6] shadow-sm whitespace-pre-wrap ${
              msg.role === 'user' 
                ? 'bg-primary text-white rounded-tr-none font-bold' 
                : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700/50'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-800 px-5 py-4 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-700/50 flex gap-1.5 items-center">
              <div className="size-1.5 bg-primary/40 rounded-full animate-bounce"></div>
              <div className="size-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="size-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
        <div className="h-4" />
      </div>

      {/* Input Area - Redesigned to match screenshots */}
      <div className="p-4 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 shrink-0 z-30 pb-32">
        <div className="flex items-center gap-3 max-w-sm mx-auto">
          <input 
            type="text" 
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Describe your symptoms..."
            className="flex-1 bg-white dark:bg-slate-900 border-2 border-blue-100 dark:border-slate-800 focus:border-primary focus:ring-4 focus:ring-primary/5 rounded-full px-6 py-4 text-sm font-bold text-slate-900 dark:text-white outline-none transition-all placeholder:text-slate-400 shadow-sm"
          />
          <button 
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            className="size-14 shrink-0 rounded-full bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/30 active:scale-90 transition-all disabled:opacity-30 disabled:grayscale"
          >
            {/* White Arrow Icon as SVG for maximum clarity */}
            <svg 
              className="size-7" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              strokeWidth="3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
            </svg>
          </button>
        </div>
        <div className="flex items-center justify-center gap-2 mt-4 opacity-40">
           <span className="material-symbols-outlined text-[12px]">lock</span>
           <p className="text-[10px] text-center text-slate-500 font-black uppercase tracking-widest">
            Medical data is strictly confidential
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChatScreen;
