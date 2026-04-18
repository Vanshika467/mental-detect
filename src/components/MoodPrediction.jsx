import { Sparkles, Brain } from 'lucide-react';

export default function MoodPrediction({ moodHistory }) {
  const recent = moodHistory.slice(-3);
  let prediction = "Stable";
  let color = "text-indigo-400";
  let bg = "from-indigo-500/20 to-violet-500/5";
  let message = "Your mood seems stable. Keep maintaining your routine.";

  if (recent.length >= 2) {
    const trend = recent[recent.length - 1].score - recent[0].score;
    if (trend > 10) {
      prediction = "Improving";
      color = "text-emerald-400";
      bg = "from-emerald-500/20 to-teal-500/5";
      message = "You're on an upward trajectory! Tomorrow looks bright.";
    } else if (trend < -15) {
      prediction = "Risk of Decline";
      color = "text-rose-400";
      bg = "from-rose-500/20 to-pink-500/5";
      message = "We noticed a dip recently. Take extra care of yourself tomorrow.";
    }
  }

  return (
    <div className={`glass-card p-6 sm:p-8 animate-fade-in-up bg-gradient-to-b ${bg} border border-white/5 relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl" />
      
      <div className="section-header relative z-10">
        <div className="section-icon bg-white/5 border border-white/10">
          <Brain className={`w-[18px] h-[18px] ${color}`} />
        </div>
        <div className="flex-1">
          <h2 className="text-[15px] font-semibold text-slate-200">Tomorrow Outlook</h2>
          <p className="text-xs text-slate-600 mt-0.5">Forecast for tomorrow</p>
        </div>
        <Sparkles className={`w-4 h-4 ${color} animate-pulse`} />
      </div>

      <div className="mt-8 relative z-10">
        <h3 className={`text-2xl font-black tracking-tight ${color}`}>{prediction}</h3>
        <p className="text-slate-400 text-sm mt-3 leading-relaxed border-l-2 border-white/10 pl-4">{message}</p>
      </div>
    </div>
  );
}
