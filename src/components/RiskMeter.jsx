import { useEffect, useState } from 'react';
import { getRiskLevel } from '../utils/analysisEngine';
import { Gauge } from 'lucide-react';

export default function RiskMeter({ score }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const { level, color } = getRiskLevel(score);

  useEffect(() => {
    const start = animatedScore;
    const end = score;
    if (start === end) return;

    const duration = 1200;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(start + (end - start) * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [score]);

  const size = 200;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75;
  const offset = arcLength - (animatedScore / 100) * arcLength;

  const getGradientId = () => {
    if (score >= 80) return 'gradient-critical';
    if (score >= 60) return 'gradient-high';
    if (score >= 40) return 'gradient-medium';
    return 'gradient-low';
  };

  return (
    <div className="glass-card p-6 sm:p-8 flex flex-col items-center animate-fade-in-up">
      <div className="section-header w-full">
        <div className="section-icon bg-gradient-to-br from-rose-500/20 to-pink-500/15 border border-rose-500/15">
          <Gauge className="w-[18px] h-[18px] text-rose-400" />
        </div>
        <div>
          <h2 className="text-[15px] font-semibold text-slate-200">Risk Assessment</h2>
          <p className="text-xs text-slate-600 mt-0.5">Composite risk analysis</p>
        </div>
      </div>

      {/* Circular Gauge */}
      <div className="relative my-2" style={{ width: size, height: size }}>
        {/* Ambient glow behind gauge */}
        <div
          className="absolute inset-4 rounded-full opacity-20 blur-2xl"
          style={{ background: color }}
        />

        <svg width={size} height={size} className="transform rotate-[135deg]">
          <defs>
            <linearGradient id="gradient-low" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="gradient-medium" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
            <linearGradient id="gradient-high" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f87171" />
            </linearGradient>
            <linearGradient id="gradient-critical" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>

          {/* Track */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="rgba(99,102,241,0.06)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
          />

          {/* Progress */}
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={`url(#${getGradientId()})`}
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="risk-meter-circle"
            style={{ filter: `drop-shadow(0 0 12px ${color}50)` }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-extrabold tabular-nums tracking-tight" style={{ color }}>
            {animatedScore}
          </span>
          <span className="text-[11px] text-slate-600 mt-1 font-medium">out of 100</span>
        </div>
      </div>

      {/* Risk Level Badge */}
      <div
        className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest border"
        style={{
          color,
          backgroundColor: `${color}12`,
          borderColor: `${color}25`,
          boxShadow: `0 0 20px ${color}10`,
        }}
      >
        {level} Risk
      </div>
    </div>
  );
}
