import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Sparkles, ChevronRight, RotateCcw, Trophy, Brain, Heart, Shield, ArrowLeft, CheckCircle2 } from 'lucide-react';

const QUIZZES = [
  {
    id: 'emotional-intelligence', title: 'Emotional Intelligence',
    description: 'Understand how well you perceive, manage, and express emotions.',
    icon: Heart, gradient: 'from-rose-500/20 to-pink-500/10', border: 'border-rose-500/20',
    accentColor: 'text-rose-400', accentBg: 'bg-rose-500/10',
    questions: [
      { q: 'When a friend cancels plans last minute, how do you usually feel?', options: ['Annoyed but understanding', 'Very upset and take it personally', 'Barely bothered', 'Curious about what happened'], scores: [3, 1, 2, 4] },
      { q: 'How easily can you tell when someone is feeling uncomfortable?', options: ['Almost always notice', 'Sometimes, if obvious', 'Rarely pick up on it', 'Only if they tell me'], scores: [4, 3, 1, 2] },
      { q: 'When you feel overwhelmed, what do you typically do?', options: ['Take a break and regroup', 'Push through and ignore it', 'Talk to someone about it', 'Shut down completely'], scores: [3, 2, 4, 1] },
      { q: 'How do you handle constructive criticism?', options: ['Welcome it openly', 'Get defensive initially but reflect later', 'Take it personally', 'Dismiss it entirely'], scores: [4, 3, 1, 2] },
      { q: 'When you achieve something great, how do you celebrate?', options: ['Share it with close friends', 'Reflect quietly and feel proud', 'Post about it publicly', 'Move on to the next goal'], scores: [3, 4, 2, 1] },
    ],
    results: [
      { min: 0, max: 8, label: 'Developing', color: 'text-orange-400', desc: 'Your emotional awareness is still growing. Try journaling your feelings daily.' },
      { min: 9, max: 13, label: 'Moderate', color: 'text-yellow-400', desc: 'You have a decent emotional foundation. Practice active listening to grow further.' },
      { min: 14, max: 17, label: 'Strong', color: 'text-emerald-400', desc: 'You show strong emotional intelligence. You handle emotions well.' },
      { min: 18, max: 20, label: 'Exceptional', color: 'text-indigo-400', desc: 'Outstanding emotional awareness! You navigate complex emotions with grace.' },
    ]
  },
  {
    id: 'stress-response', title: 'Stress Response Style',
    description: 'Discover your natural coping patterns when under pressure.',
    icon: Shield, gradient: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/20',
    accentColor: 'text-amber-400', accentBg: 'bg-amber-500/10',
    questions: [
      { q: 'When facing a tight deadline, how do you respond?', options: ['Plan and prioritize methodically', 'Panic then power through', 'Procrastinate until pressure forces action', 'Delegate or ask for help'], scores: [4, 2, 1, 3] },
      { q: 'After a stressful day, what helps you unwind?', options: ['Physical activity or exercise', 'Watching shows or scrolling', 'Talking to someone about it', 'Being alone in quiet'], scores: [4, 1, 3, 3] },
      { q: 'How does your body typically react to stress?', options: ['Tension in shoulders/jaw', 'Stomach issues or headaches', 'Trouble sleeping', 'I rarely notice physical signs'], scores: [2, 2, 1, 3] },
      { q: 'When multiple problems happen at once, you tend to…', options: ['Tackle the most important first', 'Feel paralyzed by choices', 'Address whatever is easiest', 'Step back to see the big picture'], scores: [3, 1, 2, 4] },
      { q: 'How often do you practice intentional relaxation?', options: ['Daily — meditation, breathing, etc.', 'A few times a week', 'Only when very stressed', 'Rarely or never'], scores: [4, 3, 2, 1] },
    ],
    results: [
      { min: 0, max: 8, label: 'Reactive', color: 'text-red-400', desc: 'You tend to react to stress rather than manage it. Build a daily wind-down routine.' },
      { min: 9, max: 13, label: 'Adaptive', color: 'text-yellow-400', desc: 'You cope reasonably well but have room to grow. Try regular breathing exercises.' },
      { min: 14, max: 17, label: 'Resilient', color: 'text-emerald-400', desc: 'Solid stress management skills. You bounce back well with healthy coping.' },
      { min: 18, max: 20, label: 'Zen Master', color: 'text-cyan-400', desc: 'Exceptional stress resilience! You stay calm under pressure consistently.' },
    ]
  },
  {
    id: 'wellbeing-score', title: 'Wellbeing Score',
    description: 'Get a holistic snapshot of your current mental well-being.',
    icon: Brain, gradient: 'from-indigo-500/20 to-violet-500/10', border: 'border-indigo-500/20',
    accentColor: 'text-indigo-400', accentBg: 'bg-indigo-500/10',
    questions: [
      { q: 'Over the past week, how often have you felt cheerful?', options: ['All the time', 'Most of the time', 'Some of the time', 'Rarely or never'], scores: [4, 3, 2, 1] },
      { q: 'How satisfied are you with your sleep quality?', options: ['Very satisfied', 'Somewhat satisfied', 'Not very satisfied', 'Very dissatisfied'], scores: [4, 3, 2, 1] },
      { q: 'How connected do you feel to the people around you?', options: ['Deeply connected', 'Fairly connected', 'Somewhat isolated', 'Very lonely'], scores: [4, 3, 2, 1] },
      { q: 'How often do you feel energized and motivated?', options: ['Every day', 'Most days', 'Occasionally', 'Almost never'], scores: [4, 3, 2, 1] },
      { q: 'How would you rate your ability to handle daily challenges?', options: ['I manage very well', 'I usually cope', 'I struggle sometimes', 'I feel overwhelmed often'], scores: [4, 3, 2, 1] },
      { q: 'How often do you engage in activities you enjoy?', options: ['Daily', 'Several times a week', 'Once a week', 'Rarely'], scores: [4, 3, 2, 1] },
    ],
    results: [
      { min: 0, max: 9, label: 'Needs Attention', color: 'text-red-400', desc: 'Your wellbeing needs extra care. Consider reaching out for support.' },
      { min: 10, max: 15, label: 'Fair', color: 'text-yellow-400', desc: 'Your wellbeing is moderate. Small daily habits can help improve it.' },
      { min: 16, max: 20, label: 'Good', color: 'text-emerald-400', desc: 'You\'re doing well! Keep nurturing your habits and connections.' },
      { min: 21, max: 24, label: 'Thriving', color: 'text-indigo-400', desc: 'Excellent wellbeing! Strong foundation of healthy habits.' },
    ]
  }
];

export default function SelfDiscoveryQuiz() {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [quizResults, setQuizResults] = useLocalStorage('mhrd_quizResults', {});

  const quiz = selectedQuiz !== null ? QUIZZES[selectedQuiz] : null;
  const progress = quiz ? ((currentQ) / quiz.questions.length) * 100 : 0;

  const handleAnswer = (scoreIdx) => {
    const newAnswers = [...answers, quiz.questions[currentQ].scores[scoreIdx]];
    setAnswers(newAnswers);
    if (currentQ + 1 < quiz.questions.length) {
      setCurrentQ(currentQ + 1);
    } else {
      const totalScore = newAnswers.reduce((a, b) => a + b, 0);
      const result = quiz.results.find(r => totalScore >= r.min && totalScore <= r.max) || quiz.results[quiz.results.length - 1];
      setQuizResults(prev => ({ ...prev, [quiz.id]: { score: totalScore, result: result.label, date: new Date().toISOString() } }));
      setShowResult(true);
    }
  };

  const resetQuiz = () => { setSelectedQuiz(null); setCurrentQ(0); setAnswers([]); setShowResult(false); };
  const totalScore = answers.reduce((a, b) => a + b, 0);
  const resultData = quiz ? (quiz.results.find(r => totalScore >= r.min && totalScore <= r.max) || quiz.results[quiz.results.length - 1]) : null;

  if (showResult && quiz && resultData) {
    return (
      <div className="w-full px-4 py-12 animate-in fade-in duration-500 min-h-[85vh] flex flex-col items-center justify-center">
        <div className="max-w-lg w-full glass-card p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-violet-500/10 pointer-events-none" />
          <div className="relative z-10">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center mb-6 border border-indigo-500/30 shadow-[0_0_40px_rgba(99,102,241,0.2)]">
              <Trophy className="w-10 h-10 text-indigo-400" />
            </div>
            <h2 className="text-3xl font-black text-white mb-2">Quiz Complete!</h2>
            <p className="text-slate-500 text-sm mb-8">{quiz.title}</p>
            <div className="bg-white/[0.03] rounded-2xl p-8 border border-white/[0.06] mb-6">
              <div className="text-6xl font-black text-white mb-2">{totalScore}</div>
              <div className="text-sm text-slate-500 mb-4">out of {quiz.questions.length * 4}</div>
              <div className={`text-2xl font-bold ${resultData.color} mb-3`}>{resultData.label}</div>
              <p className="text-slate-400 text-sm leading-relaxed">{resultData.desc}</p>
            </div>
            <button onClick={resetQuiz} className="w-full py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-semibold transition-all flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4" /> Try Another Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (quiz && !showResult) {
    const question = quiz.questions[currentQ];
    const Icon = quiz.icon;
    return (
      <div className="w-full px-4 py-12 animate-in fade-in duration-500 min-h-[85vh] flex flex-col items-center justify-center">
        <div className="max-w-xl w-full">
          <button onClick={resetQuiz} className="flex items-center gap-2 text-slate-500 hover:text-white text-sm mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Quizzes
          </button>
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500 font-medium">{quiz.title}</span>
              <span className="text-xs text-slate-500">{currentQ + 1} / {quiz.questions.length}</span>
            </div>
            <div className="w-full h-2 bg-white/[0.05] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-700 ease-out" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className="glass-card p-8 sm:p-10 animate-fade-in-up" key={currentQ}>
            <div className={`w-12 h-12 rounded-2xl ${quiz.accentBg} flex items-center justify-center mb-6 border ${quiz.border}`}>
              <Icon className={`w-6 h-6 ${quiz.accentColor}`} />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-8 leading-snug">{question.q}</h2>
            <div className="space-y-3 stagger">
              {question.options.map((opt, i) => (
                <button key={i} onClick={() => handleAnswer(i)} className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.06] hover:border-indigo-500/25 text-slate-200 text-sm sm:text-base font-medium transition-all duration-300 hover:translate-x-1 group flex items-center gap-3 animate-fade-in-up">
                  <span className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-xs font-bold text-slate-400 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/30 group-hover:text-indigo-400 transition-all shrink-0">{String.fromCharCode(65 + i)}</span>
                  {opt}
                  <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-indigo-400 ml-auto transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col animate-in fade-in duration-500 min-h-[calc(100vh-8rem)]">
      <div className="text-center mb-8 mt-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center mb-6 border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
          <Sparkles className="w-8 h-8 text-indigo-400" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">Self-Discovery</h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">Take science-backed quizzes to understand your emotional patterns, stress response, and overall well-being.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full flex-1 pb-4">
        {QUIZZES.map((q, idx) => {
          const Icon = q.icon;
          const pastResult = quizResults[q.id];
          return (
            <button key={q.id} onClick={() => { setSelectedQuiz(idx); setCurrentQ(0); setAnswers([]); setShowResult(false); }} className="glass-card p-8 text-left group cursor-pointer relative overflow-hidden h-full">
              <div className={`absolute inset-0 bg-gradient-to-br ${q.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              <div className="relative z-10 flex flex-col h-full">
                <div className={`w-14 h-14 rounded-2xl ${q.accentBg} flex items-center justify-center mb-6 border ${q.border} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${q.accentColor}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{q.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{q.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-slate-500">{q.questions.length} questions</span>
                  {pastResult ? (
                    <span className="badge bg-indigo-400/10 text-indigo-400 border border-indigo-400/15"><CheckCircle2 className="w-3 h-3" /> {pastResult.result}</span>
                  ) : (
                    <span className="text-xs text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">Start <ChevronRight className="w-3 h-3" /></span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
