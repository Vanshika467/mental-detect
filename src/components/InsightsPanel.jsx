import { Lightbulb, AlertTriangle, Info, CheckCircle, Zap } from 'lucide-react';

const typeConfig = {
  critical: { icon: AlertTriangle, bg: 'bg-red-400/[0.06]', border: 'border-red-400/15', iconColor: 'text-red-400', dot: 'bg-red-400' },
  warning: { icon: AlertTriangle, bg: 'bg-orange-400/[0.06]', border: 'border-orange-400/15', iconColor: 'text-orange-400', dot: 'bg-orange-400' },
  info: { icon: Info, bg: 'bg-indigo-400/[0.06]', border: 'border-indigo-400/15', iconColor: 'text-indigo-400', dot: 'bg-indigo-400' },
  positive: { icon: CheckCircle, bg: 'bg-emerald-400/[0.06]', border: 'border-emerald-400/15', iconColor: 'text-emerald-400', dot: 'bg-emerald-400' },
};

export default function InsightsPanel({ insights }) {
  const hasInsights = insights && insights.length > 0;

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-amber-500/20 to-yellow-500/15 border border-amber-500/15">
          <Lightbulb className="w-[18px] h-[18px] text-amber-400" />
        </div>
        <div className="flex-1">
          <h2 className="text-[15px] font-semibold text-slate-200">Mood Insights</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            {hasInsights ? `${insights.length} pattern${insights.length > 1 ? 's' : ''} detected` : 'Pattern analysis'}
          </p>
        </div>
        {hasInsights && (
          <span className="badge bg-amber-400/10 text-amber-400 border border-amber-400/15">
            <Sparkle /> Live
          </span>
        )}
      </div>

      {!hasInsights ? (
        <div className="flex flex-col items-center py-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-center mb-3">
            <Zap className="w-6 h-6 text-slate-700" />
          </div>
          <p className="text-sm text-slate-600">Start journaling or check in to generate mood insights.</p>
        </div>
      ) : (
        <div className="space-y-2.5 stagger">
          {insights.map((insight, i) => {
            const config = typeConfig[insight.type] || typeConfig.info;
            const IconComp = config.icon;
            return (
              <div
                key={i}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border ${config.bg} ${config.border} animate-fade-in-up transition-all duration-200 hover:bg-white/[0.02]`}
              >
                <div className="mt-0.5 shrink-0">
                  <IconComp className={`w-4 h-4 ${config.iconColor}`} />
                </div>
                <p className="text-[13px] text-slate-300 leading-relaxed flex-1">{insight.text}</p>
                <span className={`w-2 h-2 rounded-full ${config.dot} mt-2 shrink-0 animate-pulse`} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Sparkle() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor">
      <path d="M6 0L7.2 4.8L12 6L7.2 7.2L6 12L4.8 7.2L0 6L4.8 4.8L6 0Z" />
    </svg>
  );
}
