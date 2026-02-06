
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

const SymptomCheckScreen: React.FC = () => {
  const navigate = useNavigate();
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setStream(s);
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch (err) {
      console.error("Camera error:", err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvasRef.current.toDataURL('image/jpeg');
        setImage(dataUrl);
        stopCamera();
      }
    }
  };

  const analyzeSymptom = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = image.split(',')[1];
      
      // Fixed: Use gemini-3-flash-preview for vision tasks and correct contents format (object with parts)
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: 'image/jpeg'
              }
            },
            {
              text: "Describe this medical symptom briefly and suggest which type of specialist should be consulted (e.g., Dermatologist, General Practitioner). Provide a disclaimer that this is not a professional diagnosis."
            }
          ]
        }
      });
      
      setAnalysis(response.text || "Could not analyze the image. Please try again.");
    } catch (err) {
      setAnalysis("Error communicating with AI. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setAnalysis(null);
    startCamera();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white pb-10">
      <header className="p-4 flex items-center justify-between sticky top-0 bg-slate-900/80 backdrop-blur-md z-10">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-full bg-white/10">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">Visual Symptom Checker</h1>
        <div className="size-10"></div>
      </header>

      <div className="p-4 space-y-6">
        {!image ? (
          <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-black border border-white/10 shadow-2xl">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
            <div className="absolute inset-0 border-2 border-primary/30 rounded-3xl pointer-events-none flex items-center justify-center">
              <div className="size-48 border-2 border-white/50 border-dashed rounded-full"></div>
            </div>
            <button 
              onClick={captureImage}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 size-20 rounded-full bg-white flex items-center justify-center shadow-2xl active:scale-95 transition-transform"
            >
              <div className="size-16 rounded-full border-4 border-slate-900"></div>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-black border border-white/10">
              <img src={image} alt="Symptom" className="w-full h-full object-cover" />
            </div>

            {!analysis ? (
              <button 
                onClick={analyzeSymptom}
                disabled={loading}
                className="w-full py-4 bg-primary text-slate-900 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-xl disabled:opacity-50"
              >
                {loading ? <span className="animate-spin material-symbols-outlined">progress_activity</span> : <span className="material-symbols-outlined">analytics</span>}
                {loading ? 'Analyzing...' : 'Analyze Symptom'}
              </button>
            ) : (
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white space-y-4 shadow-2xl">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined">clinical_notes</span>
                  <h3 className="font-black uppercase tracking-widest text-xs">AI Insights</h3>
                </div>
                <div className="prose prose-sm dark:prose-invert">
                  <p className="leading-relaxed whitespace-pre-wrap">{analysis}</p>
                </div>
                <button 
                  onClick={reset}
                  className="w-full py-3 bg-slate-100 dark:bg-slate-700 rounded-xl font-bold text-sm text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-lg">replay</span>
                  Scan Another
                </button>
              </div>
            )}
            
            <button onClick={reset} className="w-full py-2 text-slate-400 text-sm font-bold uppercase tracking-widest">Retake Photo</button>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
        
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex gap-3 items-start">
          <span className="material-symbols-outlined text-amber-500">warning</span>
          <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
            IMPORTANT: This tool uses AI for informational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SymptomCheckScreen;
