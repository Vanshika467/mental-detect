import { CalendarDays, TrendingUp, TrendingDown } from 'lucide-react';

export default function WeeklyReportCard({ moodHistory }) {
  const recent = moodHistory.slice(-7);
  const avgScore = recent.length ? Math.round(recent.reduce((a, b) => a + b.score, 0) / recent.length) : 50;
  const isImproving = avgScore >= 50;

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-blue-500/20 to-indigo-500/15 border border-blue-500/15">
          <CalendarDays className="w-[18px] h-[18px] text-blue-400" />
        </div>
        <div className="flex-1">
          <h2 className="text-[15px] font-semibold text-slate-200">Weekly Report</h2>
          <p className="text-xs text-slate-600 mt-0.5">Last 7 days average</p>
        </div>
      </div>

      <div className="mt-6 flex items-end gap-4">
        <div className="text-5xl font-black text-white tracking-tighter">{avgScore}</div>
        <div className="mb-1.5 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.05]">
          {isImproving ? <TrendingUp className="w-4 h-4 text-emerald-400" /> : <TrendingDown className="w-4 h-4 text-orange-400" />}
          <span className={`text-sm font-medium ${isImproving ? 'text-emerald-400' : 'text-orange-400'}`}>
            {isImproving ? 'Stable' : 'Needs Focus'}
          </span>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <div className="w-full bg-white/[0.05] rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full rounded-full ${isImproving ? 'bg-gradient-to-r from-emerald-500/50 to-emerald-400' : 'bg-gradient-to-r from-orange-500/50 to-orange-400'}`}
            style={{ width: `${avgScore}%` }}
          />
        </div>
        <p className="text-sm text-slate-400 leading-relaxed">
          {isImproving 
            ? "Your mental well-being has been stable over the past week. Keep up the good habits!" 
            : "It's been a tough week. Remember to take breaks, practice self-care, and reach out if you need support."}
        </p>
      </div>
    </div>
  );
}
