import { useState } from 'react';
import { Target, CheckCircle2, Circle } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function GoalTracker() {
  const defaultGoals = [
    { id: 1, text: 'Drink 8 glasses of water', completed: false },
    { id: 2, text: 'Meditate for 10 minutes', completed: false },
    { id: 3, text: 'Take a 20 minute walk', completed: false },
    { id: 4, text: 'Write down 3 things I am grateful for', completed: false },
  ];

  const [goals, setGoals] = useLocalStorage('mhrd_goals', defaultGoals);

  const toggleGoal = (id) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const progress = Math.round((goals.filter(g => g.completed).length / goals.length) * 100) || 0;

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="flex items-center justify-between mb-6">
        <div className="section-header !mb-0">
          <div className="section-icon bg-gradient-to-br from-emerald-500/20 to-teal-500/15 border border-emerald-500/15">
            <Target className="w-[18px] h-[18px] text-emerald-400" />
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-slate-200">Daily Goals</h2>
            <p className="text-xs text-slate-600 mt-0.5">Small steps for a better mind</p>
          </div>
        </div>
        <div className="text-sm font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
          {progress}%
        </div>
      </div>

      <div className="space-y-3 mt-6">
        {goals.map(goal => (
          <div 
            key={goal.id} 
            onClick={() => toggleGoal(goal.id)}
            className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer group ${
              goal.completed 
                ? 'bg-emerald-500/5 border-emerald-500/20' 
                : 'bg-white/[0.02] border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.04]'
            }`}
          >
            {goal.completed ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-slate-500 group-hover:text-slate-400 flex-shrink-0" />
            )}
            <span className={`text-sm font-medium transition-colors ${goal.completed ? 'text-emerald-200/70 line-through' : 'text-slate-200'}`}>
              {goal.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
