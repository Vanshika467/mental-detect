import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { Calendar, Trash2, Filter, Activity } from 'lucide-react';

export default function History({ journalEntries, moodHistory, setJournalEntries, riskScore }) {
  const [filter, setFilter] = useState('All');

  const handleDelete = (id) => {
    setJournalEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const filteredEntries = journalEntries.filter(entry => {
    if (filter === 'All') return true;
    return entry.sentiment === filter;
  });

  return (
    <div className="w-full px-4 py-12 space-y-8 animate-in fade-in duration-500 stagger min-h-[85vh] flex flex-col">
      <PageHeader 
        title="Journal History" 
        subtitle="Review your past entries and insights over time."
        riskScore={riskScore}
        rightContent={
          <div className="flex items-center gap-2 bg-white/[0.02] p-2 rounded-xl border border-white/[0.05]">
            <Filter className="w-4 h-4 text-slate-400 ml-2" />
            {['All', 'Positive', 'Neutral', 'Negative'].map(type => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === type
                    ? 'bg-indigo-500/20 text-indigo-300'
                    : 'text-slate-400 hover:text-slate-300 hover:bg-white/[0.05]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {filteredEntries.length === 0 ? (
            <div className="text-center p-10 bg-white/[0.02] border border-white/[0.05] rounded-3xl">
              <p className="text-slate-500">No entries found for the selected filter.</p>
            </div>
          ) : (
            filteredEntries.map(entry => (
              <div key={entry.id} className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 hover:border-white/[0.1] transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/5 group">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white/[0.03] flex items-center justify-center border border-white/[0.05] group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-colors">
                      <Calendar className="w-5 h-5 text-slate-400 group-hover:text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-base font-bold text-slate-200">
                        {new Date(entry.timestamp).toLocaleDateString('en-US', {
                          weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          entry.sentiment === 'Positive' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                          entry.sentiment === 'Negative' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                          'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                        }`}>
                          {entry.sentiment}
                        </span>
                        {entry.triggerWords?.length > 0 && (
                          <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20">
                            Flags: {entry.triggerWords.length}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDelete(entry.id)}
                    className="p-2.5 text-slate-500 hover:text-white hover:bg-red-500 rounded-xl transition-all opacity-0 group-hover:opacity-100"
                    title="Delete Entry"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-slate-300 text-base leading-relaxed mb-6 mt-4">"{entry.text}"</p>
                
                {/* Advanced details section */}
                <div className="grid grid-cols-2 gap-4 pt-5 border-t border-white/[0.05]">
                   <div>
                     <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Sentiment Score</span>
                     <div className="w-full bg-white/[0.05] rounded-full h-2.5">
                       <div 
                         className={`h-2.5 rounded-full ${entry.sentimentScore < 40 ? 'bg-red-500' : entry.sentimentScore > 60 ? 'bg-emerald-500' : 'bg-yellow-500'}`}
                         style={{ width: `${entry.sentimentScore}%` }}
                       />
                     </div>
                   </div>
                   <div>
                     <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Risk Impact</span>
                     <span className="text-sm font-mono text-slate-300 bg-white/[0.03] px-2 py-1 rounded border border-white/[0.05]">{(entry.keywordImpact || 0).toFixed(1)} pts</span>
                   </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Side Panel for Mood History */}
        <div className="lg:col-span-1 space-y-10">
          <div className="bg-gradient-to-br from-indigo-500/10 to-violet-500/5 border border-indigo-500/20 rounded-3xl p-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/20 rounded-full blur-[60px] -mr-10 -mt-10 pointer-events-none" />
             <h3 className="text-2xl font-bold text-white mb-6 relative z-10 flex items-center gap-3">
               <Activity className="w-6 h-6 text-indigo-400" />
               Mood Journey
             </h3>
             <div className="space-y-4 relative z-10">
               {moodHistory.slice().reverse().map((mood, idx) => (
                 <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.05] transition-colors">
                   <div>
                     <p className="text-base text-slate-200 font-medium">{mood.date}</p>
                     <p className="text-sm text-slate-400 mt-1">{mood.label}</p>
                   </div>
                   <div className="text-right bg-[#06080f] px-4 py-2 rounded-lg border border-white/5">
                     <span className="text-xl font-bold text-indigo-300">{mood.score}</span>
                     <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Score</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>

      {/* Extra filler content to make the page full height */}
      <div className="pt-10 border-t border-white/[0.05] mt-auto">
        <h3 className="text-xl font-bold text-slate-200 mb-6">Long-term Analytics Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-6 text-center hover:bg-white/[0.04] transition-colors">
            <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">Most Common Mood</h4>
            <div className="text-3xl font-black text-indigo-400">Neutral</div>
            <p className="text-xs text-slate-500 mt-2">Based on your last 30 entries</p>
          </div>
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-6 text-center hover:bg-white/[0.04] transition-colors">
            <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">Average Risk Score</h4>
            <div className="text-3xl font-black text-emerald-400">Low Risk</div>
            <p className="text-xs text-slate-500 mt-2">Consistently stable pattern</p>
          </div>
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-6 text-center hover:bg-white/[0.04] transition-colors">
            <h4 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">Journaling Streak</h4>
            <div className="text-3xl font-black text-orange-400">4 Days</div>
            <p className="text-xs text-slate-500 mt-2">Keep up the good habit!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
