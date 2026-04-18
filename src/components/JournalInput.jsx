import { useState } from 'react';
import { Send, Sparkles, FileText, Clock, BookOpen, ChevronRight } from 'lucide-react';
import { highlightTriggerWords } from '../utils/analysisEngine';

const PROMPT_CATEGORIES = [
  {
    label: 'Gratitude', emoji: '🙏', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20',
    prompts: [
      'Write about 3 things that made you smile today.',
      'Who is someone you appreciate and why?',
      'What small comfort do you often take for granted?',
      'Describe a recent moment that felt peaceful.',
    ]
  },
  {
    label: 'Anxiety Release', emoji: '🌊', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20',
    prompts: [
      'What is worrying you right now? Write it all out.',
      'Describe the worst case scenario — then the most likely one.',
      'What would you tell a friend who felt the way you do?',
      'List 3 things within your control right now.',
    ]
  },
  {
    label: 'Self-Reflection', emoji: '🪞', color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20',
    prompts: [
      'How have you grown in the past month?',
      'What emotion have you been avoiding lately?',
      'Describe your ideal day — what would it look like?',
      'What patterns do you notice in your mood lately?',
    ]
  },
  {
    label: 'Wind Down', emoji: '🌙', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20',
    prompts: [
      'What was the highlight of your day?',
      'What is one thing you accomplished today, no matter how small?',
      'Write a letter to tomorrow\'s version of yourself.',
      'What do you want to let go of before you sleep?',
    ]
  },
];

export default function JournalInput({ onAnalyze, lastAnalysis, compact = false }) {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [showPrompts, setShowPrompts] = useState(false);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      onAnalyze(text);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleAnalyze();
    }
  };

  const usePrompt = (prompt) => {
    setText(prompt + '\n\n');
    setShowPrompts(false);
  };

  const sentimentColor = lastAnalysis?.sentiment === 'Positive'
    ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20'
    : lastAnalysis?.sentiment === 'Negative'
    ? 'text-red-400 bg-red-400/10 border-red-400/20'
    : 'text-slate-400 bg-slate-400/10 border-slate-400/20';

  const highlighted = lastAnalysis ? highlightTriggerWords(lastAnalysis.inputText || '') : [];
  const category = PROMPT_CATEGORIES[activeCategory];

  return (
    <div className="glass-card p-6 sm:p-8 animate-fade-in-up">
      {/* Header */}
      <div className="section-header">
        <div className="section-icon bg-gradient-to-br from-indigo-500/20 to-violet-500/15 border border-indigo-500/15">
          <FileText className="w-[18px] h-[18px] text-indigo-400" />
        </div>
        <div className="flex-1">
          <h2 className="text-[15px] font-semibold text-slate-200">Journal Entry</h2>
          <p className="text-xs text-slate-600 mt-0.5">Express your thoughts — System will analyze patterns</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPrompts(!showPrompts)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${showPrompts ? 'bg-indigo-500/15 text-indigo-400 border-indigo-500/25' : 'bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.06]'}`}
          >
            <BookOpen className="w-3 h-3" /> Guided Prompts
          </button>
          {lastAnalysis && (
            <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
              <Clock className="w-3 h-3" />
              <span>Just now</span>
            </div>
          )}
        </div>
      </div>

      {/* Guided Prompts Panel */}
      {showPrompts && (
        <div className="mb-5 animate-slide-down">
          {/* Category Pills */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
            {PROMPT_CATEGORIES.map((cat, i) => (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(i)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap border ${
                  activeCategory === i
                    ? `${cat.bg} ${cat.color} ${cat.border}`
                    : 'bg-white/[0.02] text-slate-500 border-white/[0.05] hover:bg-white/[0.05]'
                }`}
              >
                <span>{cat.emoji}</span> {cat.label}
              </button>
            ))}
          </div>
          {/* Prompt List */}
          <div className="space-y-2 stagger">
            {category.prompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => usePrompt(prompt)}
                className="w-full text-left p-3.5 rounded-xl bg-white/[0.015] border border-white/[0.04] hover:bg-white/[0.04] hover:border-indigo-500/15 text-sm text-slate-300 transition-all duration-300 group flex items-center gap-3 animate-fade-in-up"
              >
                <span className={`${category.color} text-base`}>{category.emoji}</span>
                <span className="flex-1">{prompt}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-700 group-hover:text-indigo-400 transition-colors shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Textarea */}
      <div className="relative group">
        <textarea
          id="journal-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={compact ? 6 : 10}
          placeholder="Write about how you're feeling today... What's been on your mind?"
          className="w-full min-h-[200px] bg-white/[0.02] border border-white/[0.06] rounded-2xl px-5 py-4 text-base sm:text-lg text-slate-200 placeholder-slate-700 focus:border-indigo-500/30 transition-all duration-300 leading-relaxed group-hover:border-white/[0.1]"
        />
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-slate-700">
              {text.length > 0 ? (
                <><span className="text-indigo-400/70 font-medium">{text.split(/\s+/).filter(Boolean).length}</span> words</>
              ) : (
                '⌘+Enter to analyze'
              )}
            </span>
          </div>
          <button
            id="analyze-btn"
            onClick={handleAnalyze}
            disabled={!text.trim() || isAnalyzing}
            className="btn-primary flex items-center gap-2.5 disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isAnalyzing ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Analyze Entry
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysis Result */}
      {lastAnalysis && (
        <div className="mt-6 pt-5 border-t border-white/[0.04] animate-slide-down">
          {/* Badges Row */}
          <div className="flex items-center gap-2.5 mb-4 flex-wrap">
            <span className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold mr-1">Result</span>
            <span className={`badge border ${sentimentColor}`}>
              {lastAnalysis.sentiment === 'Positive' ? '😊' : lastAnalysis.sentiment === 'Negative' ? '😟' : '😐'}
              {' '}{lastAnalysis.sentiment}
            </span>
            <span className="badge bg-indigo-400/10 text-indigo-400 border border-indigo-400/20">
              Score: {lastAnalysis.sentimentScore}/100
            </span>
            {lastAnalysis.triggerWords.length > 0 && (
              <span className="badge bg-red-400/10 text-red-400 border border-red-400/20">
                ⚠ {lastAnalysis.triggerWords.length} trigger{lastAnalysis.triggerWords.length > 1 ? 's' : ''}
              </span>
            )}
          </div>

          {/* Highlighted Text */}
          {highlighted.length > 0 && (
            <div className="bg-white/[0.015] rounded-xl p-4 text-sm text-slate-400 leading-relaxed border border-white/[0.03]">
              {highlighted.map((part, i) =>
                part.isTrigger ? (
                  <span key={i} className="trigger-word">{part.text}</span>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
