import { useState, useEffect } from 'react';
import { Wind, X } from 'lucide-react';

export default function BreathingExercise({ isOpen, onClose }) {
  const [phase, setPhase] = useState('inhale'); // inhale, hold, exhale, hold-out
  const [timeLeft, setTimeLeft] = useState(4);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev > 1) return prev - 1;
        
        // Switch phases
        switch (phase) {
          case 'inhale': setPhase('hold'); return 7;
          case 'hold': setPhase('exhale'); return 8;
          case 'exhale': setPhase('inhale'); return 4; // Skip hold-out for 4-7-8
          default: setPhase('inhale'); return 4;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  if (!isOpen) return null;

  const circleScale = phase === 'inhale' ? 'scale-150' : phase === 'exhale' ? 'scale-75' : 'scale-150';
  const circleColor = phase === 'inhale' ? 'bg-indigo-500/30' : phase === 'exhale' ? 'bg-emerald-500/30' : 'bg-indigo-500/30';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06080f]/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-[#0b0e17] border border-white/10 rounded-3xl p-10 max-w-sm w-full mx-4 shadow-2xl relative flex flex-col items-center text-center">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white p-2">
          <X className="w-5 h-5" />
        </button>
        
        <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-6">
          <Wind className="w-6 h-6 text-cyan-400" />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">4-7-8 Breathing</h2>
        <p className="text-slate-400 text-sm mb-12">Follow the circle to relax your mind.</p>

        <div className="relative w-48 h-48 flex items-center justify-center mb-10">
          <div className={`absolute w-32 h-32 rounded-full ${circleColor} transition-transform duration-[4000ms] ease-in-out ${isActive ? circleScale : ''}`} />
          <div className="absolute w-24 h-24 rounded-full bg-[#0b0e17] shadow-[0_0_20px_rgba(0,0,0,0.5)] z-10 flex flex-col items-center justify-center border border-white/5">
            <span className="text-2xl font-bold text-white">{isActive ? timeLeft : 'Ready'}</span>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">{isActive ? phase : ''}</span>
          </div>
        </div>

        <button 
          onClick={() => {
            if (!isActive) {
              setPhase('inhale');
              setTimeLeft(4);
            }
            setIsActive(!isActive);
          }}
          className="w-full py-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-bold transition-all"
        >
          {isActive ? 'Stop Exercise' : 'Start Breathing'}
        </button>
      </div>
    </div>
  );
}
