import { CalendarDays } from 'lucide-react';

export default function MoodHeatmap({ moodHistory }) {
  // Generate 30 days of mock data if history is short for visual purposes
  const days = Array.from({ length: 30 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    const dateStr = d.toISOString().split('T')[0];
    const historical = moodHistory.find(m => m.date === dateStr);
    
    // Fallback random score just to show the heatmap structure
    const score = historical ? historical.score : Math.floor(Math.random() * 40) + 40; 
    
    let colorClass = 'bg-white/[0.03] border-white/[0.05]';
    if (score >= 80) colorClass = 'bg-emerald-500/80 border-emerald-500/20';
    else if (score >= 60) colorClass = 'bg-emerald-500/40 border-emerald-500/10';
    else if (score >= 40) colorClass = 'bg-amber-500/40 border-amber-500/10';
    else if (score > 0) colorClass = 'bg-rose-500/60 border-rose-500/20';

    return { id: i, score, colorClass, dateStr };
  });

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-fuchsia-500/20 to-pink-500/15 border border-fuchsia-500/15">
          <CalendarDays className="w-[18px] h-[18px] text-fuchsia-400" />
        </div>
        <div className="flex-1">
          <h2 className="text-[15px] font-semibold text-slate-200">Mood Heatmap</h2>
          <p className="text-xs text-slate-600 mt-0.5">Last 30 days intensity</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-7 gap-2">
        {days.map(day => (
          <div 
            key={day.id} 
            className={`w-full aspect-square rounded-md border ${day.colorClass} transition-transform hover:scale-110 cursor-pointer flex items-center justify-center`}
            title={`${day.dateStr}: Score ${day.score}`}
          />
        ))}
      </div>
      
      <div className="mt-8 flex items-center justify-end gap-2 text-xs text-slate-500">
        <span>Low</span>
        <div className="w-3 h-3 rounded-sm bg-rose-500/60" />
        <div className="w-3 h-3 rounded-sm bg-amber-500/40" />
        <div className="w-3 h-3 rounded-sm bg-emerald-500/40" />
        <div className="w-3 h-3 rounded-sm bg-emerald-500/80" />
        <span>High</span>
      </div>
    </div>
  );
}
