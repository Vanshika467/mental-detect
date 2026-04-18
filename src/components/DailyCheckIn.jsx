import { useState } from 'react';
import { Smile, Check } from 'lucide-react';

const MOODS = [
  { emoji: '😊', label: 'Great', score: 85, gradient: 'from-emerald-500/20 to-emerald-600/5', border: 'border-emerald-500/25', activeBorder: 'border-emerald-400/60', glow: 'shadow-emerald-500/15' },
  { emoji: '😐', label: 'Okay', score: 55, gradient: 'from-yellow-500/20 to-yellow-600/5', border: 'border-yellow-500/25', activeBorder: 'border-yellow-400/60', glow: 'shadow-yellow-500/15' },
  { emoji: '😟', label: 'Low', score: 30, gradient: 'from-orange-500/20 to-orange-600/5', border: 'border-orange-500/25', activeBorder: 'border-orange-400/60', glow: 'shadow-orange-500/15' },
  { emoji: '😢', label: 'Bad', score: 10, gradient: 'from-red-500/20 to-red-600/5', border: 'border-red-500/25', activeBorder: 'border-red-400/60', glow: 'shadow-red-500/15' },
];

export default function DailyCheckIn({ todayMood, onCheckIn }) {
  const [selected, setSelected] = useState(todayMood);
  const [justClicked, setJustClicked] = useState(null);

  const handleSelect = (mood) => {
    setSelected(mood.label);
    setJustClicked(mood.label);
    onCheckIn(mood);
    setTimeout(() => setJustClicked(null), 600);
  };

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      {/* Header */}
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-amber-500/20 to-orange-500/15 border border-amber-500/15">
          <Smile className="w-[18px] h-[18px] text-amber-400" />
        </div>
        <div className="flex-1">
          <h2 className="text-[15px] font-semibold text-slate-200">Daily Check-in</h2>
          <p className="text-xs text-slate-600 mt-0.5">How are you feeling right now?</p>
        </div>
        {selected && (
          <span className="badge bg-indigo-400/10 text-indigo-400 border border-indigo-400/15">
            <Check className="w-3 h-3" /> Logged
          </span>
        )}
      </div>

      {/* Mood Buttons */}
      <div className="grid grid-cols-4 gap-3">
        {MOODS.map((mood) => {
          const isSelected = selected === mood.label;
          return (
            <button
              key={mood.label}
              id={`mood-${mood.label.toLowerCase()}`}
              onClick={() => handleSelect(mood)}
              className={`
                relative flex flex-col items-center gap-2 py-5 px-3 rounded-2xl border
                bg-gradient-to-b transition-all duration-300 cursor-pointer
                ${mood.gradient}
                ${isSelected ? `${mood.activeBorder} scale-105 shadow-xl ${mood.glow}` : `${mood.border} opacity-60 hover:opacity-90 hover:scale-102`}
                ${justClicked === mood.label ? 'animate-scale-in' : ''}
              `}
            >
              <span className={`text-3xl transition-transform duration-300 ${isSelected ? 'scale-110' : ''}`}>{mood.emoji}</span>
              <span className="text-[11px] font-semibold text-slate-300">{mood.label}</span>
              {isSelected && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
