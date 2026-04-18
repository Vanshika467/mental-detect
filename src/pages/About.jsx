import PageHeader from '../components/PageHeader';
import { BrainCircuit, ActivitySquare, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full px-4 py-12 min-h-[85vh] flex flex-col justify-center animate-in fade-in duration-500 stagger">
      <div className="mb-16 text-center">
        <h1 className="text-5xl md:text-6xl font-black text-white tracking-tight mb-6">About MindGuard</h1>
        <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">Understanding how we protect and analyze your mental well-being.</p>
      </div>
      
      <div className="space-y-12">
        {/* Intro Section */}
        <div className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 relative overflow-hidden">
          {/* Background blobs */}
          <div className="absolute top-[-50%] right-[-10%] w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-50%] left-[-10%] w-[400px] h-[400px] bg-violet-500/20 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="relative z-10">
            <p className="text-slate-300 leading-relaxed text-lg text-center max-w-3xl mx-auto">
              MindGuard is a simulated mental health risk detection tool. It analyzes journaling text, sentiment, behavioral inputs, and daily check-ins to provide insights and suggestions.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 backdrop-blur-md p-10 rounded-3xl border border-white/10 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-purple-500/10 flex flex-col items-start">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 mb-6">
                <BrainCircuit className="w-7 h-7 text-indigo-400" />
              </div>
              <h3 className="text-indigo-400 font-bold text-2xl mb-4">Sentiment Analysis</h3>
              <p className="text-slate-400 leading-relaxed text-lg">Powered by advanced text analysis to understand your mood through journal entries with high precision.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-10 rounded-3xl border border-white/10 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-purple-500/10 flex flex-col items-start">
              <div className="w-14 h-14 rounded-2xl bg-violet-500/20 flex items-center justify-center border border-violet-500/30 mb-6">
                <ActivitySquare className="w-7 h-7 text-violet-400" />
              </div>
              <h3 className="text-indigo-400 font-bold text-2xl mb-4">Risk Detection</h3>
              <p className="text-slate-400 leading-relaxed text-lg">Calculates risk based on behavioral indicators, sleep quality, daily activity, and social interaction levels.</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-10 rounded-3xl border border-white/10 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-purple-500/10 flex flex-col items-start">
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 mb-6">
                <Lightbulb className="w-7 h-7 text-cyan-400" />
              </div>
              <h3 className="text-indigo-400 font-bold text-2xl mb-4">Actionable Insights</h3>
              <p className="text-slate-400 leading-relaxed text-lg">Provides tailored suggestions and visualizes your mood history over time to help you build better habits.</p>
            </div>
          </div>
        </div>

        {/* New Mission Section to increase page height */}
        <div className="bg-gradient-to-br from-indigo-900/20 to-violet-900/20 border border-indigo-500/10 rounded-3xl p-10 mt-12 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-4">Our Mission & Vision</h2>
              <p className="text-slate-300 leading-relaxed text-lg mb-4">
                At MindGuard, we believe that mental well-being should be accessible, proactive, and deeply integrated into our daily digital lives. We built this platform to explore how pattern recognition and journaling can serve as early indicators for mental health risks.
              </p>
              <p className="text-slate-400 leading-relaxed">
                By understanding emotional trajectories over time, individuals can take timely actions, practice better coping mechanisms, and seek professional help before a crisis occurs. Technology should empower mental resilience, and that starts with self-awareness.
              </p>
            </div>
            <div className="w-full md:w-1/3 aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden shadow-[0_0_50px_rgba(99,102,241,0.1)]">
               <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-transparent" />
               <BrainCircuit className="w-24 h-24 text-indigo-400/50" />
            </div>
          </div>
        </div>

        {/* Disclaimer Section */}
        <div className="mt-12 p-8 bg-red-500/10 border border-red-500/20 rounded-2xl shadow-[0_0_20px_rgba(239,68,68,0.15)] relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-transparent pointer-events-none" />
           <div className="relative z-10">
             <h4 className="text-red-400 font-bold text-xl mb-3 flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
               Important Disclaimer
             </h4>
             <p className="text-red-200/80 leading-relaxed text-lg">
               This is a demonstration project and <strong>NOT</strong> a medical tool. If you or someone you know is struggling with mental health, please reach out to a professional healthcare provider or emergency services immediately.
             </p>
           </div>
        </div>
      </div>
    </div>
  );
}
