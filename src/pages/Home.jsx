import { Link } from 'react-router-dom';
import { ArrowRight, Info, FileText } from 'lucide-react';
import MoodChart from '../components/MoodChart';
import SuggestionsPanel from '../components/SuggestionsPanel';
import DailyCheckIn from '../components/DailyCheckIn';
import EmergencyAlert from '../components/EmergencyAlert';
import HabitBuilder from '../components/HabitBuilder';
import MoodAnalytics from '../components/MoodAnalytics';

export default function Home({ riskScore, moodHistory, suggestions, todayMood, onCheckIn, journalEntries, sleepHours, activityLevel, socialLevel }) {
  // Calculate mood trend insight
  let moodTrend = null;
  let trendPercent = 0;
  if (moodHistory && moodHistory.length >= 2) {
    const recentScores = moodHistory.slice(-7);
    const last = recentScores[recentScores.length - 1].score;
    const first = recentScores[0].score;
    trendPercent = last - first;
    const sign = trendPercent > 0 ? '+' : '';
    const direction = trendPercent >= 0 ? 'improved' : 'declined';
    moodTrend = `Your mood ${direction} by ${sign}${Math.round(trendPercent)}% over the last week.`;
  }

  const hasEntries = journalEntries && journalEntries.length > 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      
      {/* Hero Section — tighter vertical spacing */}
      <section className="text-center py-10 lg:py-14 w-full flex flex-col items-center justify-start">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-4 leading-tight w-full px-4">
          Mental Health <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">Risk Detector</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed px-4">
          Track your journaling, behaviors, and mood patterns to identify early signs of mental health risks and receive personalized suggestions.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link 
            to="/analyze" 
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-base transition-all duration-300 hover:scale-[1.03] shadow-[0_0_20px_rgba(79,70,229,0.3)]"
          >
            Start Analysis
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link 
            to="/about" 
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-white rounded-2xl font-bold text-base transition-all duration-300 hover:scale-[1.03]"
          >
            <Info className="w-4 h-4 text-gray-400" />
            Learn More
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

      {/* Dashboard Section */}
      <section className="space-y-6 mt-2">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight mb-1">Your Dashboard</h2>
          <p className="text-gray-400 text-sm">Overview of your recent mental well-being data.</p>
        </div>

        <div className="mb-4">
          <EmergencyAlert riskScore={riskScore} />
        </div>

        {/* Empty state when no journal entries */}
        {!hasEntries && (
          <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-8 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/15 flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-indigo-400/60" />
            </div>
            <p className="text-slate-400 text-sm mb-1 font-medium">No entries yet.</p>
            <p className="text-slate-600 text-xs">Start journaling to see personalized insights and suggestions.</p>
            <Link to="/analyze" className="mt-4 text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 font-medium">
              Write your first entry <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area: Chart and Goals */}
          <div className="lg:col-span-2 space-y-6 stagger">
            <div>
              <MoodChart moodHistory={moodHistory} />
              {/* Smart Mood Trend Insight */}
              {moodTrend && (
                <p className="text-center text-xs font-medium text-slate-500 mt-3 py-2 px-4 bg-white/[0.02] rounded-lg border border-white/[0.04]">
                  <span className={trendPercent >= 0 ? 'text-emerald-400/80' : 'text-orange-400/80'}>
                    {moodTrend}
                  </span>
                </p>
              )}
            </div>
            <HabitBuilder />
          </div>
          
          {/* Right Sidebar Area: Check-in, Reports, and Suggestions */}
          <div className="lg:col-span-1 space-y-6 stagger">
            <DailyCheckIn todayMood={todayMood} onCheckIn={onCheckIn} />
            <MoodAnalytics 
              moodHistory={moodHistory} 
              sleepHours={sleepHours}
              activityLevel={activityLevel}
              socialLevel={socialLevel}
            />
            <SuggestionsPanel suggestions={suggestions} />
          </div>
        </div>
      </section>
    </div>
  );
}
