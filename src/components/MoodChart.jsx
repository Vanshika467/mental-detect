import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { TrendingDown, TrendingUp } from 'lucide-react';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const score = payload[0].value;
  const color = score >= 65 ? '#34d399' : score >= 40 ? '#fbbf24' : '#f87171';

  return (
    <div className="glass-card-static px-4 py-3 !bg-[#0a0e1a]/95 shadow-2xl border border-white/10">
      <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">{label}</p>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
        <p className="text-sm font-bold" style={{ color }}>
          Mood: {score}
        </p>
      </div>
    </div>
  );
}

export default function MoodChart({ moodHistory }) {
  const recent = moodHistory.slice(-10);
  const hasLowStreak = recent.filter(m => m.score <= 35).length >= 3;

  let hasSuddenDrop = false;
  for (let i = 1; i < recent.length; i++) {
    if (recent[i - 1].score - recent[i].score > 25) {
      hasSuddenDrop = true;
      break;
    }
  }

  // Calculate trend
  const avg = recent.reduce((a, b) => a + b.score, 0) / recent.length;
  const lastHalf = recent.slice(-Math.ceil(recent.length / 2));
  const lastHalfAvg = lastHalf.reduce((a, b) => a + b.score, 0) / lastHalf.length;
  const trending = lastHalfAvg >= avg ? 'up' : 'down';

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="flex items-center justify-between mb-5">
        <div className="section-header !mb-0">
          <div className="section-icon bg-gradient-to-br from-violet-500/20 to-purple-500/15 border border-violet-500/15">
            {trending === 'up' ? (
              <TrendingUp className="w-[18px] h-[18px] text-emerald-400" />
            ) : (
              <TrendingDown className="w-[18px] h-[18px] text-orange-400" />
            )}
          </div>
          <div>
            <h2 className="text-[15px] font-semibold text-slate-200">Mood Timeline</h2>
            <p className="text-xs text-slate-600 mt-0.5">Last {recent.length} day trend</p>
          </div>
        </div>

        <div className="flex gap-2">
          {hasLowStreak && (
            <span className="badge bg-red-400/8 text-red-400 border border-red-400/15">📉 Low Streak</span>
          )}
          {hasSuddenDrop && (
            <span className="badge bg-orange-400/8 text-orange-400 border border-orange-400/15">⚡ Drop</span>
          )}
          <span className={`badge ${trending === 'up' ? 'bg-emerald-400/8 text-emerald-400 border border-emerald-400/15' : 'bg-orange-400/8 text-orange-400 border border-orange-400/15'}`}>
            {trending === 'up' ? '↗ Improving' : '↘ Declining'}
          </span>
        </div>
      </div>

      <div className="h-80 lg:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={recent} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#818cf8" stopOpacity={0.3} />
                <stop offset="40%" stopColor="#a78bfa" stopOpacity={0.12} />
                <stop offset="100%" stopColor="#818cf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="label" axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              y={35}
              stroke="#f8717125"
              strokeDasharray="6 4"
            />
            <Area
              type="monotone"
              dataKey="score"
              stroke="#818cf8"
              strokeWidth={2.5}
              fill="url(#moodGradient)"
              dot={{ r: 4, fill: '#0b0f1e', stroke: '#818cf8', strokeWidth: 2.5 }}
              activeDot={{
                r: 7, fill: '#818cf8', stroke: '#0b0f1e', strokeWidth: 3,
                style: { filter: 'drop-shadow(0 0 8px rgba(129,140,248,0.5))' },
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
