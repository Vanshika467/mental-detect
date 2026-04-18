import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { BarChart3, TrendingUp, Moon, Zap, Users } from 'lucide-react';

const MOOD_CATEGORIES = [
  { name: 'Great', min: 70, color: '#34d399' },
  { name: 'Good', min: 50, color: '#818cf8' },
  { name: 'Okay', min: 30, color: '#fbbf24' },
  { name: 'Low', min: 0, color: '#f87171' },
];

export default function MoodAnalytics({ moodHistory, sleepHours, activityLevel, socialLevel }) {
  const distribution = useMemo(() => {
    if (!moodHistory || moodHistory.length === 0) return [];
    const counts = { Great: 0, Good: 0, Okay: 0, Low: 0 };
    moodHistory.forEach(m => {
      if (m.score >= 70) counts.Great++;
      else if (m.score >= 50) counts.Good++;
      else if (m.score >= 30) counts.Okay++;
      else counts.Low++;
    });
    return MOOD_CATEGORIES.map(c => ({ name: c.name, value: counts[c.name], color: c.color })).filter(c => c.value > 0);
  }, [moodHistory]);

  const avgScore = useMemo(() => {
    if (!moodHistory || moodHistory.length === 0) return 0;
    return Math.round(moodHistory.reduce((a, b) => a + b.score, 0) / moodHistory.length);
  }, [moodHistory]);

  const bestDay = useMemo(() => {
    if (!moodHistory || moodHistory.length === 0) return null;
    return moodHistory.reduce((best, m) => m.score > best.score ? m : best, moodHistory[0]);
  }, [moodHistory]);

  const insights = useMemo(() => {
    const list = [];
    const sleep = sleepHours || 7;
    const activity = activityLevel || 'medium';
    const social = socialLevel || 'medium';

    if (sleep < 6) list.push({ icon: Moon, text: 'Low sleep may be impacting your mood. Try to get 7–8 hours.', color: 'text-violet-400', bg: 'bg-violet-500/10' });
    else if (sleep >= 8) list.push({ icon: Moon, text: 'Great sleep habits! This positively supports your mood.', color: 'text-emerald-400', bg: 'bg-emerald-500/10' });

    if (activity === 'low') list.push({ icon: Zap, text: 'Low activity detected. Even a 15-min walk can boost your mood.', color: 'text-amber-400', bg: 'bg-amber-500/10' });
    else if (activity === 'high') list.push({ icon: Zap, text: 'High activity is boosting your well-being. Keep it up!', color: 'text-emerald-400', bg: 'bg-emerald-500/10' });

    if (social === 'low') list.push({ icon: Users, text: 'Social isolation can affect mood. Try reaching out to a friend.', color: 'text-rose-400', bg: 'bg-rose-500/10' });
    else if (social === 'high') list.push({ icon: Users, text: 'Strong social connections are helping your mental health.', color: 'text-emerald-400', bg: 'bg-emerald-500/10' });

    if (avgScore >= 70) list.push({ icon: TrendingUp, text: 'Your overall mood trend is excellent. You\'re thriving!', color: 'text-indigo-400', bg: 'bg-indigo-500/10' });
    else if (avgScore < 40) list.push({ icon: TrendingUp, text: 'Your mood has been lower than usual. Take time for self-care.', color: 'text-orange-400', bg: 'bg-orange-500/10' });

    return list;
  }, [sleepHours, activityLevel, socialLevel, avgScore]);

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-indigo-500/20 to-violet-500/15 border border-indigo-500/15">
          <BarChart3 className="w-[18px] h-[18px] text-indigo-400" />
        </div>
        <div className="flex-1">
          <h2 className="text-[15px] font-semibold text-slate-200">Mood Analytics</h2>
          <p className="text-xs text-slate-600 mt-0.5">Patterns & correlations</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Average Score */}
        <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-4 text-center">
          <div className="text-3xl font-black text-white">{avgScore}</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Avg Score</div>
        </div>
        {/* Best Day */}
        <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-4 text-center">
          <div className="text-3xl font-black text-emerald-400">{bestDay?.score || '—'}</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Best Day</div>
        </div>
      </div>

      {/* Distribution Donut */}
      {distribution.length > 0 && (
        <div className="flex items-center gap-4 mb-6">
          <div className="w-24 h-24 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={distribution} cx="50%" cy="50%" innerRadius={25} outerRadius={40} paddingAngle={3} dataKey="value" stroke="none">
                  {distribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-2">
            {distribution.map(d => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: d.color }} />
                <span className="text-xs text-slate-300 font-medium flex-1">{d.name}</span>
                <span className="text-xs text-slate-500">{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Smart Insights */}
      {insights.length > 0 && (
        <div className="space-y-2">
          <span className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold">Insights</span>
          {insights.map((insight, i) => {
            const Icon = insight.icon;
            return (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.015] border border-white/[0.04]">
                <div className={`w-7 h-7 rounded-lg ${insight.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                  <Icon className={`w-3.5 h-3.5 ${insight.color}`} />
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{insight.text}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
