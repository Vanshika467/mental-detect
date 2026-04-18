import PageHeader from '../components/PageHeader';
import { Phone, HeartPulse, ShieldAlert, Sparkles, BookOpen } from 'lucide-react';

export default function Resources({ riskScore }) {
  return (
    <div className="space-y-12 animate-in fade-in duration-500 stagger w-full px-4 py-12 min-h-[85vh] flex flex-col">
      <PageHeader 
        title="Support & Resources" 
        subtitle="Tools and contacts to help you manage your mental well-being."
        riskScore={riskScore}
      />

      {/* Emergency Section */}
      <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 sm:p-8 relative overflow-hidden mb-8 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row items-start gap-6">
          <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center shrink-0 border border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
            <ShieldAlert className="w-7 h-7 text-red-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-red-400">Immediate Help</h3>
            <p className="text-red-300/80 mt-2 text-sm sm:text-base max-w-2xl leading-relaxed">
              If you or someone you know is experiencing a mental health crisis, please reach out immediately. These resources are free, confidential, and available 24/7.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <a href="tel:988" className="flex items-center gap-4 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 p-4 rounded-xl transition-all group shadow-sm hover:scale-[1.02]">
                <Phone className="w-6 h-6 text-red-400 group-hover:scale-110 group-hover:-rotate-12 transition-transform" />
                <div>
                  <div className="text-white font-bold text-xl tracking-wide">988</div>
                  <div className="text-xs text-red-300 uppercase tracking-wider font-semibold mt-0.5">Suicide & Crisis Lifeline</div>
                </div>
              </a>
              <div className="flex items-center gap-4 bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 p-4 rounded-xl shadow-sm transition-all hover:scale-[1.02] cursor-default">
                <HeartPulse className="w-6 h-6 text-red-400" />
                <div>
                  <div className="text-white font-bold text-xl tracking-wide">Text HOME</div>
                  <div className="text-xs text-red-300 uppercase tracking-wider font-semibold mt-0.5">To 741741 (Crisis Text Line)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coping Mechanisms */}
      <div className="pt-4">
        <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          Quick Coping Mechanisms
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-blue-500/5 hover:border-white/20">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-5 border border-blue-500/20">
              <div className="w-5 h-5 rounded-full bg-blue-400 animate-pulse shadow-[0_0_15px_rgba(96,165,250,0.5)]" />
            </div>
            <h4 className="text-white font-semibold text-lg mb-2">4-7-8 Breathing</h4>
            <p className="text-sm text-slate-400 leading-relaxed">Inhale for 4 seconds, hold your breath for 7 seconds, then exhale slowly for 8 seconds. Repeat 4 times.</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-emerald-500/5 hover:border-white/20">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-5 border border-emerald-500/20">
              <span className="text-emerald-400 font-black text-xl">5</span>
            </div>
            <h4 className="text-white font-semibold text-lg mb-2">5-4-3-2-1 Grounding</h4>
            <p className="text-sm text-slate-400 leading-relaxed">Identify 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you can taste to bring yourself to the present.</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-purple-500/5 hover:border-white/20">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-5 border border-purple-500/20">
              <BookOpen className="w-6 h-6 text-purple-400" />
            </div>
            <h4 className="text-white font-semibold text-lg mb-2">Progressive Relaxation</h4>
            <p className="text-sm text-slate-400 leading-relaxed">Systematically tense and release each muscle group in your body, starting from your toes and moving up to your head.</p>
          </div>
        </div>
      </div>

      {/* Additional filler content to extend height */}
      <div className="pt-8 border-t border-white/[0.05] mt-auto">
        <h3 className="text-xl font-bold text-slate-200 mb-6">Professional Directories & Groups</h3>
        <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-4">
            <h4 className="text-white font-semibold text-lg">Find a Therapist Near You</h4>
            <p className="text-slate-400 leading-relaxed">
              If coping mechanisms aren't enough, connecting with a licensed professional can make a massive difference. 
              Use verified directories like Psychology Today or BetterHelp to find specialists tailored to your specific emotional or behavioral patterns.
            </p>
            <div className="flex gap-4 mt-4">
              <span className="px-4 py-2 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 text-sm cursor-pointer hover:bg-indigo-500/20">Therapy Directories</span>
              <span className="px-4 py-2 bg-violet-500/10 text-violet-400 rounded-xl border border-violet-500/20 text-sm cursor-pointer hover:bg-violet-500/20">Support Groups</span>
            </div>
          </div>
          <div className="w-full md:w-64 h-40 bg-gradient-to-br from-indigo-500/10 to-transparent border border-white/10 rounded-2xl flex items-center justify-center">
            <span className="text-slate-500 text-sm font-medium">Directory Preview</span>
          </div>
        </div>
      </div>
    </div>
  );
}
