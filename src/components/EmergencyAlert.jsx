import { AlertTriangle, Phone, Heart, X, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function EmergencyAlert({ riskScore }) {
  const [dismissed, setDismissed] = useState(false);

  if (riskScore < 80 || dismissed) return null;

  return (
    <div className="emergency-banner p-6 animate-slide-down relative overflow-hidden">
      {/* Background pulse effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-500/[0.03] via-transparent to-red-500/[0.03] animate-pulse pointer-events-none" />

      <button
        onClick={() => setDismissed(true)}
        className="absolute top-4 right-4 p-1.5 rounded-xl hover:bg-white/[0.05] text-slate-600 hover:text-slate-300 transition-colors cursor-pointer z-10"
        aria-label="Dismiss alert"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-start gap-5 relative z-[1]">
        <div className="w-14 h-14 rounded-2xl bg-red-500/12 border border-red-500/20 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-7 h-7 text-red-400" />
        </div>

        <div className="flex-1">
          <h3 className="text-lg font-bold text-red-300 mb-1.5">
            You Might Need Support
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed mb-5 max-w-xl">
            Your risk indicators are elevated. Remember — reaching out is a sign of strength.
            You are not alone, and professional support is available.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="tel:9820466726" className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-indigo-500/20 transition-all duration-200 group">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-300">AASRA Helpline</p>
                <p className="text-sm text-indigo-400 font-mono font-bold">9820466726</p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-700 group-hover:text-indigo-400 transition-colors" />
            </a>
            <a href="tel:9152987821" className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-pink-500/20 transition-all duration-200 group">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center shrink-0">
                <Heart className="w-4 h-4 text-pink-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-300">iCall Counseling</p>
                <p className="text-sm text-pink-400 font-mono font-bold">9152987821</p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-700 group-hover:text-pink-400 transition-colors" />
            </a>
          </div>

          <p className="text-[10px] text-slate-700 mt-4">
            ⚠️ This is a simulated tool for demonstration purposes. Always consult a professional for real concerns.
          </p>
        </div>
      </div>
    </div>
  );
}
