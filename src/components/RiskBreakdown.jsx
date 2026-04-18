import { BarChart3 } from 'lucide-react';

const BREAKDOWN_ITEMS = [
  { key: 'sentiment', label: 'Sentiment', max: 30, icon: '🧠', color: '#818cf8' },
  { key: 'keyword', label: 'Keywords', max: 25, icon: '🔤', color: '#f87171' },
  { key: 'sleep', label: 'Sleep', max: 20, icon: '🌙', color: '#a78bfa' },
  { key: 'activity', label: 'Activity', max: 15, icon: '🏃', color: '#22d3ee' },
  { key: 'streak', label: 'Mood Streak', max: 10, icon: '📈', color: '#fbbf24' },
];

export default function RiskBreakdown({ breakdown }) {
  const total = Object.values(breakdown || {}).reduce((a, b) => a + b, 0);

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-purple-500/20 to-fuchsia-500/15 border border-purple-500/15">
          <BarChart3 className="w-[18px] h-[18px] text-purple-400" />
        </div>
        <div>
          <h2 className="text-[15px] font-semibold text-slate-200">Risk Breakdown</h2>
          <p className="text-xs text-slate-600 mt-0.5">Contributing factors</p>
        </div>
      </div>

      <div className="space-y-4">
        {BREAKDOWN_ITEMS.map(({ key, label, max, icon, color }) => {
          const value = breakdown?.[key] ?? 0;
          const pct = Math.min(100, (value / max) * 100);
          return (
            <div key={key} className="group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm">{icon}</span>
                  <span className="text-xs text-slate-400 font-medium">{label}</span>
                </div>
                <span className="text-xs font-bold tabular-nums" style={{ color }}>
                  {value}<span className="text-slate-700">/{max}</span>
                </span>
              </div>
              <div className="h-[7px] bg-white/[0.03] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out group-hover:brightness-125"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${color}30, ${color})`,
                    boxShadow: `0 0 14px ${color}25`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-white/[0.04] flex items-center justify-between">
        <span className="text-xs text-slate-600 font-medium">Total Composite Score</span>
        <span className="text-sm font-bold text-slate-200 tabular-nums">
          {total}<span className="text-slate-700">/100</span>
        </span>
      </div>
    </div>
  );
}
