import { useState, useMemo } from 'react';
import { Flame, Plus, X, CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const DEFAULT_HABITS = [
  { id: 'h1', text: 'Drink 8 glasses of water', emoji: '💧' },
  { id: 'h2', text: 'Meditate for 10 minutes', emoji: '🧘' },
  { id: 'h3', text: 'Take a 20 minute walk', emoji: '🚶' },
  { id: 'h4', text: 'Write 3 things I\'m grateful for', emoji: '📝' },
];

const getToday = () => new Date().toISOString().split('T')[0];
const getLast7Days = () => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    days.push({ date: d.toISOString().split('T')[0], day: d.toLocaleDateString('en-US', { weekday: 'short' }).charAt(0) });
  }
  return days;
};

export default function HabitBuilder() {
  const [habits, setHabits] = useLocalStorage('mhrd_habits', DEFAULT_HABITS);
  const [completions, setCompletions] = useLocalStorage('mhrd_habitCompletions', {});
  const [newHabit, setNewHabit] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const today = getToday();
  const last7 = useMemo(() => getLast7Days(), []);

  const toggleHabit = (habitId) => {
    setCompletions(prev => {
      const dayData = prev[today] || {};
      return { ...prev, [today]: { ...dayData, [habitId]: !dayData[habitId] } };
    });
  };

  const isCompleted = (habitId, date) => completions[date || today]?.[habitId] || false;

  const addHabit = () => {
    if (!newHabit.trim()) return;
    const id = 'h_' + Date.now();
    setHabits(prev => [...prev, { id, text: newHabit.trim(), emoji: '✨' }]);
    setNewHabit('');
    setShowAdd(false);
  };

  const removeHabit = (id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const getStreak = (habitId) => {
    let streak = 0;
    const d = new Date();
    // Start from yesterday if today hasn't been completed
    if (!isCompleted(habitId, today)) d.setDate(d.getDate() - 1);
    else { streak = 1; d.setDate(d.getDate() - 1); }
    while (true) {
      const dateStr = d.toISOString().split('T')[0];
      if (completions[dateStr]?.[habitId]) { streak++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return streak;
  };

  const todayDone = habits.filter(h => isCompleted(h.id)).length;
  const todayTotal = habits.length;
  const progressPct = todayTotal > 0 ? Math.round((todayDone / todayTotal) * 100) : 0;
  const circumference = 2 * Math.PI * 28;
  const strokeOffset = circumference - (progressPct / 100) * circumference;

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div className="section-header !mb-0">
          <div className="section-icon bg-gradient-to-br from-orange-500/20 to-amber-500/15 border border-orange-500/15">
            <Flame className="w-[18px] h-[18px] text-orange-400" />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-slate-200">Habit Builder</h2>
            <p className="text-xs text-slate-600 mt-0.5">Build streaks, build resilience</p>
          </div>
        </div>
        {/* Progress Ring */}
        <div className="relative w-14 h-14">
          <svg className="w-14 h-14 -rotate-90" viewBox="0 0 64 64">
            <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
            <circle cx="32" cy="32" r="28" fill="none" stroke="url(#habitGrad)" strokeWidth="4" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeOffset} className="transition-all duration-700" />
            <defs><linearGradient id="habitGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#f97316" /><stop offset="100%" stopColor="#eab308" /></linearGradient></defs>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-orange-400">{progressPct}%</span>
        </div>
      </div>

      {/* Habits List */}
      <div className="space-y-3">
        {habits.map(habit => {
          const done = isCompleted(habit.id);
          const streak = getStreak(habit.id);
          return (
            <div key={habit.id} className={`flex items-center gap-3 p-4 rounded-xl border transition-all group ${done ? 'bg-orange-500/5 border-orange-500/20' : 'bg-white/[0.02] border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.04]'}`}>
              <button onClick={() => toggleHabit(habit.id)} className="shrink-0">
                {done ? <CheckCircle2 className="w-5 h-5 text-orange-400" /> : <Circle className="w-5 h-5 text-slate-500 group-hover:text-slate-400" />}
              </button>
              <span className="text-lg shrink-0">{habit.emoji}</span>
              <span className={`text-sm font-medium flex-1 transition-colors ${done ? 'text-orange-200/70 line-through' : 'text-slate-200'}`}>{habit.text}</span>
              {/* Streak */}
              {streak > 0 && (
                <span className="flex items-center gap-1 text-xs font-bold text-orange-400 bg-orange-400/10 px-2 py-1 rounded-lg border border-orange-400/20">
                  <Flame className={`w-3 h-3 ${streak >= 3 ? 'streak-flame' : ''}`} /> {streak}d
                </span>
              )}
              {/* 7-day dots */}
              <div className="hidden sm:flex items-center gap-1 ml-2">
                {last7.map(d => (
                  <div key={d.date} className={`w-2 h-2 rounded-full ${isCompleted(habit.id, d.date) ? 'bg-orange-400' : 'bg-white/[0.08]'}`} title={d.date} />
                ))}
              </div>
              <button onClick={() => removeHabit(habit.id)} className="p-1 text-slate-700 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all shrink-0"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          );
        })}
      </div>

      {/* Add Habit */}
      {showAdd ? (
        <div className="mt-4 flex gap-2 animate-slide-down">
          <input value={newHabit} onChange={e => setNewHabit(e.target.value)} onKeyDown={e => e.key === 'Enter' && addHabit()} placeholder="New habit..." className="flex-1 bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500/30" autoFocus />
          <button onClick={addHabit} className="px-4 py-3 rounded-xl bg-orange-500/20 text-orange-400 font-semibold text-sm hover:bg-orange-500/30 transition-all border border-orange-500/20">Add</button>
          <button onClick={() => { setShowAdd(false); setNewHabit(''); }} className="p-3 rounded-xl bg-white/[0.03] text-slate-500 hover:text-white transition-all border border-white/[0.06]"><X className="w-4 h-4" /></button>
        </div>
      ) : (
        <button onClick={() => setShowAdd(true)} className="mt-4 w-full py-3 rounded-xl border border-dashed border-white/[0.08] text-slate-500 hover:text-slate-300 hover:border-white/[0.15] transition-all text-sm font-medium flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> Add Custom Habit
        </button>
      )}
    </div>
  );
}
