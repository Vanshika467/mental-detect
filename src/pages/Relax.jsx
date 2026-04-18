import { useState, useEffect, useRef, useCallback } from 'react';
import { Wind, Target, Heart, Leaf, X, Play, RotateCcw, Trophy } from 'lucide-react';

/* ─── Color Breathing ─── */
function ColorBreathing({ onClose }) {
  const [phase, setPhase] = useState('inhale');
  const [timeLeft, setTimeLeft] = useState(4);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev > 1) return prev - 1;
        switch (phase) {
          case 'inhale': setPhase('hold'); return 7;
          case 'hold': setPhase('exhale'); return 8;
          case 'exhale': setCycles(c => c + 1); setPhase('inhale'); return 4;
          default: setPhase('inhale'); return 4;
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isActive, phase]);

  const phaseColors = { inhale: 'from-indigo-500/40 to-violet-500/40', hold: 'from-violet-500/40 to-purple-500/40', exhale: 'from-emerald-500/40 to-teal-500/40' };
  const phaseScale = { inhale: 'scale-[1.6]', hold: 'scale-[1.6]', exhale: 'scale-[0.8]' };
  const phaseLabel = { inhale: 'Breathe In', hold: 'Hold', exhale: 'Breathe Out' };

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-52 h-52 flex items-center justify-center mb-8">
        <div className={`absolute w-40 h-40 rounded-full bg-gradient-to-br ${phaseColors[phase]} transition-transform duration-[4000ms] ease-in-out ${isActive ? phaseScale[phase] : ''} blur-sm`} />
        <div className={`absolute w-32 h-32 rounded-full bg-gradient-to-br ${phaseColors[phase]} transition-transform duration-[4000ms] ease-in-out ${isActive ? phaseScale[phase] : ''} opacity-60`} />
        <div className="absolute w-20 h-20 rounded-full bg-[#0b0e17] shadow-[0_0_30px_rgba(0,0,0,0.5)] z-10 flex flex-col items-center justify-center border border-white/5">
          <span className="text-2xl font-bold text-white">{isActive ? timeLeft : '—'}</span>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest mt-0.5">{isActive ? phaseLabel[phase] : 'Ready'}</span>
        </div>
      </div>
      {cycles > 0 && <p className="text-xs text-slate-500 mb-4">{cycles} cycle{cycles > 1 ? 's' : ''} completed</p>}
      <button onClick={() => { if (!isActive) { setPhase('inhale'); setTimeLeft(4); setCycles(0); } setIsActive(!isActive); }} className="w-full py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-semibold transition-all text-sm">
        {isActive ? 'Stop' : 'Start Breathing'}
      </button>
    </div>
  );
}

/* ─── Focus Tap Game ─── */
function FocusTapGame({ onClose }) {
  const [circles, setCircles] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bestScore, setBestScore] = useState(() => parseInt(localStorage.getItem('mhrd_focusBest') || '0'));
  const areaRef = useRef(null);

  const spawnCircle = useCallback(() => {
    const id = Date.now() + Math.random();
    const x = 10 + Math.random() * 80;
    const y = 10 + Math.random() * 80;
    const size = 30 + Math.random() * 30;
    setCircles(prev => [...prev, { id, x, y, size }]);
    setTimeout(() => setCircles(prev => prev.filter(c => c.id !== id)), 1500);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const spawner = setInterval(spawnCircle, 800);
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { setIsPlaying(false); clearInterval(spawner); clearInterval(timer); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => { clearInterval(spawner); clearInterval(timer); };
  }, [isPlaying, spawnCircle]);

  const tapCircle = (id) => {
    setCircles(prev => prev.filter(c => c.id !== id));
    setScore(prev => prev + 1);
  };

  const startGame = () => { setScore(0); setTimeLeft(30); setCircles([]); setIsPlaying(true); };

  useEffect(() => {
    if (!isPlaying && score > bestScore) { setBestScore(score); localStorage.setItem('mhrd_focusBest', score.toString()); }
  }, [isPlaying, score, bestScore]);

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center justify-between w-full mb-4">
        <div className="flex gap-4">
          <div className="text-center"><div className="text-xl font-black text-white">{score}</div><div className="text-[9px] text-slate-500 uppercase">Score</div></div>
          <div className="text-center"><div className="text-xl font-black text-amber-400">{bestScore}</div><div className="text-[9px] text-slate-500 uppercase">Best</div></div>
        </div>
        <div className="text-center"><div className="text-xl font-black text-indigo-400">{timeLeft}s</div><div className="text-[9px] text-slate-500 uppercase">Time</div></div>
      </div>
      <div ref={areaRef} className="relative w-full h-56 bg-white/[0.02] border border-white/[0.06] rounded-2xl overflow-hidden mb-4">
        {!isPlaying && timeLeft === 30 && (
          <div className="absolute inset-0 flex items-center justify-center"><p className="text-slate-500 text-sm">Tap the circles as fast as you can!</p></div>
        )}
        {!isPlaying && timeLeft === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Trophy className="w-8 h-8 text-amber-400 mb-2" />
            <p className="text-white font-bold text-lg">Score: {score}</p>
            <p className="text-slate-500 text-xs">Best: {bestScore}</p>
          </div>
        )}
        {circles.map(c => (
          <button key={c.id} onClick={() => tapCircle(c.id)} className="absolute rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 transition-all animate-scale-in cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.4)]"
            style={{ left: `${c.x}%`, top: `${c.y}%`, width: c.size, height: c.size, transform: 'translate(-50%, -50%)' }} />
        ))}
      </div>
      <button onClick={startGame} className="w-full py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-semibold transition-all text-sm flex items-center justify-center gap-2">
        {timeLeft === 0 ? <><RotateCcw className="w-4 h-4" /> Play Again</> : <><Play className="w-4 h-4" /> {isPlaying ? 'Playing...' : 'Start Game'}</>}
      </button>
    </div>
  );
}

/* ─── Gratitude Jar ─── */
function GratitudeJar({ onClose }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('mhrd_gratitudeJar') || '[]'));
  const [input, setInput] = useState('');

  const addItem = () => {
    if (!input.trim()) return;
    const newItems = [{ text: input.trim(), date: new Date().toLocaleDateString(), id: Date.now() }, ...items].slice(0, 20);
    setItems(newItems);
    localStorage.setItem('mhrd_gratitudeJar', JSON.stringify(newItems));
    setInput('');
  };

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && addItem()} placeholder="I'm grateful for..." className="flex-1 bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/30" />
        <button onClick={addItem} className="px-5 py-3 rounded-xl bg-pink-500/20 text-pink-400 font-semibold text-sm hover:bg-pink-500/30 transition-all border border-pink-500/20">Add</button>
      </div>
      <div className="relative bg-gradient-to-b from-white/[0.01] to-amber-500/[0.03] border border-white/[0.06] rounded-2xl p-4 min-h-[180px] overflow-hidden">
        {/* Jar shape decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500/30 via-orange-400/30 to-amber-500/30 rounded-full" />
        {items.length === 0 ? (
          <p className="text-slate-600 text-sm text-center mt-16">Your jar is empty. Add something you're grateful for!</p>
        ) : (
          <div className="space-y-2 max-h-[200px] overflow-y-auto">
            {items.map((item, i) => (
              <div key={item.id} className="flex items-start gap-2 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] animate-fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <span className="text-pink-400 text-sm mt-0.5">♥</span>
                <div className="flex-1">
                  <p className="text-sm text-slate-300">{item.text}</p>
                  <p className="text-[10px] text-slate-600 mt-0.5">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Zen Garden ─── */
function ZenGarden({ onClose }) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);
    ctx.fillStyle = '#0d1117';
    ctx.fillRect(0, 0, rect.width, rect.height);
    // Draw some initial sand texture dots
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = `rgba(99,102,241,${0.03 + Math.random() * 0.05})`;
      ctx.beginPath();
      ctx.arc(Math.random() * rect.width, Math.random() * rect.height, 1 + Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);

  const getPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const startDraw = (e) => { isDrawing.current = true; lastPos.current = getPos(e); };
  const endDraw = () => { isDrawing.current = false; };
  const draw = (e) => {
    if (!isDrawing.current) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pos = getPos(e);
    ctx.strokeStyle = 'rgba(139,92,246,0.5)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(139,92,246,0.3)';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.shadowBlur = 0;
    lastPos.current = pos;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = '#0d1117';
    ctx.fillRect(0, 0, rect.width, rect.height);
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = `rgba(99,102,241,${0.03 + Math.random() * 0.05})`;
      ctx.beginPath();
      ctx.arc(Math.random() * rect.width, Math.random() * rect.height, 1 + Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  return (
    <div>
      <p className="text-xs text-slate-500 mb-3 text-center">Draw patterns in the sand to find your zen</p>
      <canvas ref={canvasRef} className="w-full h-48 rounded-xl border border-white/[0.06] cursor-crosshair touch-none"
        onMouseDown={startDraw} onMouseUp={endDraw} onMouseLeave={endDraw} onMouseMove={draw}
        onTouchStart={startDraw} onTouchEnd={endDraw} onTouchMove={draw} />
      <button onClick={clearCanvas} className="mt-3 w-full py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-slate-400 text-xs font-medium transition-all flex items-center justify-center gap-2">
        <RotateCcw className="w-3 h-3" /> Clear Garden
      </button>
    </div>
  );
}

/* ─── Main Relax Page ─── */
const GAMES = [
  { id: 'breathing', title: 'Color Breathing', desc: 'Follow expanding colors through a calming 4-7-8 breathing cycle.', icon: Wind, gradient: 'from-indigo-500/20 to-violet-500/10', border: 'border-indigo-500/20', color: 'text-indigo-400', Component: ColorBreathing },
  { id: 'focus', title: 'Focus Tap', desc: 'Tap appearing circles to sharpen your focus and beat your high score.', icon: Target, gradient: 'from-cyan-500/20 to-blue-500/10', border: 'border-cyan-500/20', color: 'text-cyan-400', Component: FocusTapGame },
  { id: 'gratitude', title: 'Gratitude Jar', desc: 'Collect moments of gratitude in your personal digital jar.', icon: Heart, gradient: 'from-pink-500/20 to-rose-500/10', border: 'border-pink-500/20', color: 'text-pink-400', Component: GratitudeJar },
  { id: 'zen', title: 'Zen Garden', desc: 'Draw peaceful patterns in a digital sand garden to relax your mind.', icon: Leaf, gradient: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/20', color: 'text-emerald-400', Component: ZenGarden },
];

export default function Relax() {
  const [activeGame, setActiveGame] = useState(null);

  return (
    <div className="w-full flex flex-col animate-in fade-in duration-500 min-h-[calc(100vh-8rem)]">
      <div className="text-center mb-8 mt-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-6 border border-emerald-500/30 shadow-[0_0_30px_rgba(52,211,153,0.15)]">
          <Leaf className="w-8 h-8 text-emerald-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">Relax & Focus</h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">Interactive exercises and games designed to help you de-stress, sharpen focus, and practice mindfulness.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full flex-1 pb-4">
        {GAMES.map(game => {
          const Icon = game.icon;
          const isActive = activeGame === game.id;
          return (
            <div key={game.id} className={`glass-card overflow-hidden flex flex-col transition-all duration-500 ${isActive ? 'col-span-1 lg:col-span-2' : ''}`}>
              <div className={`p-6 sm:p-8 flex flex-col h-full ${isActive ? 'pb-2' : ''}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${game.gradient} flex items-center justify-center border ${game.border} shrink-0`}>
                      <Icon className={`w-6 h-6 ${game.color}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{game.title}</h3>
                      <p className="text-slate-400 text-xs mt-0.5">{game.desc}</p>
                    </div>
                  </div>
                  {isActive && (
                    <button onClick={() => setActiveGame(null)} className="p-2 text-slate-500 hover:text-white transition-colors rounded-lg hover:bg-white/[0.05]">
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {!isActive && (
                  <button onClick={() => setActiveGame(game.id)} className="w-full py-4 mt-auto rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] text-white font-medium text-base transition-all flex items-center justify-center gap-2">
                    <Play className="w-5 h-5" /> Open
                  </button>
                )}
              </div>
              {isActive && (
                <div className="px-6 sm:px-8 pb-6 sm:pb-8 flex-1 flex flex-col animate-slide-down">
                  <div className="border-t border-white/[0.05] pt-6 flex-1 flex flex-col justify-center">
                    <game.Component onClose={() => setActiveGame(null)} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
