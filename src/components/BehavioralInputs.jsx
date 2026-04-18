import { Moon, Dumbbell, Users, Zap } from 'lucide-react';

const LEVELS = ['low', 'medium', 'high'];
const levelLabels = { low: 'Low', medium: 'Medium', high: 'High' };

const levelColors = {
  low: 'border-red-400/20 bg-red-400/[0.06] text-red-400/80',
  medium: 'border-yellow-400/20 bg-yellow-400/[0.06] text-yellow-400/80',
  high: 'border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-400/80',
};
const levelActiveColors = {
  low: 'border-red-400/50 bg-red-400/15 text-red-300 shadow-lg shadow-red-500/[0.08] ring-1 ring-red-400/20',
  medium: 'border-yellow-400/50 bg-yellow-400/15 text-yellow-300 shadow-lg shadow-yellow-500/[0.08] ring-1 ring-yellow-400/20',
  high: 'border-emerald-400/50 bg-emerald-400/15 text-emerald-300 shadow-lg shadow-emerald-500/[0.08] ring-1 ring-emerald-400/20',
};

export default function BehavioralInputs({
  sleepHours, setSleepHours,
  activityLevel, setActivityLevel,
  socialLevel, setSocialLevel,
}) {
  const sleepQuality =
    sleepHours >= 7 && sleepHours <= 9
      ? { label: 'Optimal', color: 'text-emerald-400', emoji: '✅' }
      : sleepHours >= 5
      ? { label: 'Below Avg', color: 'text-yellow-400', emoji: '⚠️' }
      : { label: 'Critical', color: 'text-red-400', emoji: '🚨' };

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      {/* Header */}
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-cyan-500/20 to-blue-500/15 border border-cyan-500/15">
          <Zap className="w-[18px] h-[18px] text-cyan-400" />
        </div>
        <div>
          <h2 className="text-[15px] font-semibold text-slate-200">Behavioral Tracking</h2>
          <p className="text-xs text-slate-600 mt-0.5">Daily habits affecting your score</p>
        </div>
      </div>

      {/* Sleep Hours */}
      <div className="mb-7">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <Moon className="w-4 h-4 text-violet-400" />
            <span className="text-sm text-slate-300 font-medium">Sleep Hours</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-xl font-bold text-indigo-300 tabular-nums">{sleepHours}h</span>
            <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${sleepQuality.color} bg-current/10`}>
              {sleepQuality.emoji} {sleepQuality.label}
            </span>
          </div>
        </div>
        <input
          id="sleep-slider"
          type="range"
          min={0} max={12} step={0.5}
          value={sleepHours}
          onChange={(e) => setSleepHours(parseFloat(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-[10px] text-slate-700 mt-1.5 px-0.5">
          <span>0h</span><span>3h</span><span>6h</span><span>9h</span><span>12h</span>
        </div>
      </div>

      {/* Activity Level */}
      <div className="mb-7">
        <div className="flex items-center gap-2.5 mb-3">
          <Dumbbell className="w-4 h-4 text-violet-400" />
          <span className="text-sm text-slate-300 font-medium">Physical Activity</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {LEVELS.map((level) => (
            <button
              key={level}
              id={`activity-${level}`}
              onClick={() => setActivityLevel(level)}
              className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-250 cursor-pointer ${
                activityLevel === level ? levelActiveColors[level] : levelColors[level]
              }`}
            >
              {levelLabels[level]}
            </button>
          ))}
        </div>
      </div>

      {/* Social Interaction */}
      <div>
        <div className="flex items-center gap-2.5 mb-3">
          <Users className="w-4 h-4 text-violet-400" />
          <span className="text-sm text-slate-300 font-medium">Social Interaction</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {LEVELS.map((level) => (
            <button
              key={level}
              id={`social-${level}`}
              onClick={() => setSocialLevel(level)}
              className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-250 cursor-pointer ${
                socialLevel === level ? levelActiveColors[level] : levelColors[level]
              }`}
            >
              {levelLabels[level]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
