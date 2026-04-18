import { useState, useCallback, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  analyzeText,
  calculateRiskScore,
  generateInsights,
  generateSuggestions,
  generateSeedMoodHistory,
} from './utils/analysisEngine';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Analyze from './pages/Analyze';
import History from './pages/History';
import Resources from './pages/Resources';
import About from './pages/About';
import SelfDiscoveryQuiz from './pages/SelfDiscoveryQuiz';
import Relax from './pages/Relax';

export default function App() {
  // --- Persisted State ---
  const [moodHistory, setMoodHistory] = useLocalStorage('mhrd_moodHistory', generateSeedMoodHistory());
  const [journalEntries, setJournalEntries] = useLocalStorage('mhrd_journalEntries', []);
  const [todayMood, setTodayMood] = useLocalStorage('mhrd_todayMood', null);

  // --- Session State ---
  const [sleepHours, setSleepHours] = useState(7);
  const [activityLevel, setActivityLevel] = useState('medium');
  const [socialLevel, setSocialLevel] = useState('medium');
  const [lastAnalysis, setLastAnalysis] = useState(null);

  // Derived values from last analysis
  const sentimentScore = lastAnalysis?.sentimentScore ?? 50;
  const keywordImpact = lastAnalysis?.keywordImpact ?? 0;

  // --- Risk Calculation ---
  const { riskScore, breakdown } = useMemo(() => {
    return calculateRiskScore({
      sentimentScore,
      keywordImpact,
      sleepHours,
      activityLevel,
      socialLevel,
      moodHistory: moodHistory.map(m => m.score),
    });
  }, [sentimentScore, keywordImpact, sleepHours, activityLevel, socialLevel, moodHistory]);

  // --- Insights ---
  const insights = useMemo(() => {
    return generateInsights({
      sentiment: lastAnalysis?.sentiment || 'Neutral',
      sleepHours,
      activityLevel,
      socialLevel,
      moodHistory: moodHistory.map(m => m.score),
      riskScore,
      triggerWords: lastAnalysis?.triggerWords || [],
    });
  }, [lastAnalysis, sleepHours, activityLevel, socialLevel, moodHistory, riskScore]);

  // --- Suggestions ---
  const suggestions = useMemo(() => generateSuggestions({ sleepHours, activityLevel, sentimentScore, riskScore }), [sleepHours, activityLevel, sentimentScore, riskScore]);

  // --- Handlers ---
  const handleAnalyze = useCallback((text) => {
    const analysis = analyzeText(text);
    setLastAnalysis({ ...analysis, inputText: text });

    // Save journal entry
    const entry = {
      id: Date.now(),
      text,
      ...analysis,
      timestamp: new Date().toISOString(),
    };
    setJournalEntries(prev => [entry, ...prev].slice(0, 50));
  }, [setJournalEntries]);

  const handleCheckIn = useCallback((mood) => {
    const today = new Date().toISOString().split('T')[0];
    const label = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    setTodayMood(mood.label);

    setMoodHistory(prev => {
      const filtered = prev.filter(m => m.date !== today);
      return [...filtered, { date: today, label, score: mood.score }].slice(-10);
    });
  }, [setMoodHistory, setTodayMood]);

  return (
    <div className="min-h-screen flex flex-col bg-[#06080f] font-sans text-slate-200 selection:bg-indigo-500/30">
      <Navbar />
      
      <main className="flex-1 w-full px-4 lg:px-10 pt-4 pb-8">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                riskScore={riskScore}
                moodHistory={moodHistory}
                insights={insights}
                suggestions={suggestions}
                todayMood={todayMood}
                onCheckIn={handleCheckIn}
                journalEntries={journalEntries}
                sleepHours={sleepHours}
                activityLevel={activityLevel}
                socialLevel={socialLevel}
              />
            } 
          />
          <Route 
            path="/analyze" 
            element={
              <Analyze 
                riskScore={riskScore}
                onAnalyze={handleAnalyze}
                lastAnalysis={lastAnalysis}
                sleepHours={sleepHours}
                setSleepHours={setSleepHours}
                activityLevel={activityLevel}
                setActivityLevel={setActivityLevel}
                socialLevel={socialLevel}
                setSocialLevel={setSocialLevel}
                breakdown={breakdown}
              />
            } 
          />
          <Route path="/discover" element={<SelfDiscoveryQuiz />} />
          <Route path="/relax" element={<Relax />} />
          <Route 
            path="/history" 
            element={
              <History 
                journalEntries={journalEntries} 
                moodHistory={moodHistory} 
                setJournalEntries={setJournalEntries}
                riskScore={riskScore}
              />
            } 
          />
          <Route path="/resources" element={<Resources riskScore={riskScore} />} />
          <Route path="/about" element={<About />} />
        </Routes>

        {/* Footer */}
        <footer className="mt-16 pb-8 text-center border-t border-gray-800/50 pt-8">
          <p className="text-sm text-gray-500">
            MindGuard — Behavioral Health Tracking Tool
          </p>
          <p className="text-xs text-gray-600 mt-1.5">
            This tool is for awareness only and not a medical diagnosis. Always consult a qualified professional.
          </p>
        </footer>
      </main>
    </div>
  );
}
