import { Compass, ArrowRight } from 'lucide-react';

export default function SuggestionsPanel({ suggestions }) {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-emerald-500/20 to-teal-500/15 border border-emerald-500/15">
          <Compass className="w-[18px] h-[18px] text-emerald-400" />
        </div>
        <div>
          <h2 className="text-[15px] font-semibold text-slate-200">Smart Suggestions</h2>
          <p className="text-xs text-slate-600 mt-0.5">Personalized for your current state</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger">
        {suggestions.map((sug, i) => (
          <div
            key={i}
            className="group flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:bg-white/[0.03] hover:border-indigo-500/15 transition-all duration-300 cursor-default animate-fade-in-up"
          >
            <span className="text-2xl mt-0.5 group-hover:scale-110 transition-transform duration-300 shrink-0">
              {sug.icon}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-semibold text-slate-200">{sug.title}</h3>
                <ArrowRight className="w-3 h-3 text-slate-700 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all duration-200" />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{sug.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
