/* ======================================================
   Mental Health Risk Detector — Core Analysis Engine
   ====================================================== */

// Trigger words grouped by severity
const TRIGGER_WORDS = {
  high: ['hopeless', 'suicidal', 'worthless', 'die', 'ending', 'unbearable', 'helpless'],
  medium: ['sad', 'alone', 'anxious', 'depressed', 'overwhelmed', 'scared', 'empty', 'numb'],
  low: ['tired', 'stressed', 'worried', 'upset', 'frustrated', 'exhausted', 'irritated', 'restless'],
};

// Positive words for sentiment balance
const POSITIVE_WORDS = [
  'happy', 'grateful', 'excited', 'wonderful', 'amazing', 'love', 'joy',
  'hopeful', 'inspired', 'motivated', 'peaceful', 'content', 'proud',
  'confident', 'blessed', 'cheerful', 'optimistic', 'calm', 'relaxed',
  'energetic', 'great', 'good', 'better', 'fantastic', 'awesome',
];

/**
 * Analyze text for sentiment and trigger words.
 * Returns: { sentiment, sentimentScore, triggerWords, keywordImpact }
 */
export function analyzeText(text) {
  if (!text || !text.trim()) {
    return {
      sentiment: 'Neutral',
      sentimentScore: 50,
      triggerWords: [],
      keywordImpact: 0,
    };
  }

  const lower = text.toLowerCase();
  const words = lower.match(/\b[a-z]+\b/g) || [];
  const foundTriggers = [];
  let negativeWeight = 0;

  // Scan for trigger words
  for (const word of words) {
    if (TRIGGER_WORDS.high.includes(word)) {
      foundTriggers.push({ word, severity: 'high' });
      negativeWeight += 30;
    } else if (TRIGGER_WORDS.medium.includes(word)) {
      foundTriggers.push({ word, severity: 'medium' });
      negativeWeight += 18;
    } else if (TRIGGER_WORDS.low.includes(word)) {
      foundTriggers.push({ word, severity: 'low' });
      negativeWeight += 8;
    }
  }

  // Count positive words
  let positiveWeight = 0;
  for (const word of words) {
    if (POSITIVE_WORDS.includes(word)) {
      positiveWeight += 12;
    }
  }

  // Sentiment score: 0 (very negative) – 100 (very positive)
  const rawScore = 50 - negativeWeight + positiveWeight;
  const sentimentScore = Math.max(0, Math.min(100, rawScore));

  let sentiment;
  if (sentimentScore >= 65) sentiment = 'Positive';
  else if (sentimentScore >= 40) sentiment = 'Neutral';
  else sentiment = 'Negative';

  // Keyword impact: 0-100 based on triggers found
  const keywordImpact = Math.min(100, negativeWeight);

  return {
    sentiment,
    sentimentScore,
    triggerWords: [...new Map(foundTriggers.map(t => [t.word, t])).values()],
    keywordImpact,
  };
}

/**
 * Highlight trigger words in text by wrapping them in <span> elements.
 * Returns an array of React-friendly objects.
 */
export function highlightTriggerWords(text) {
  if (!text) return [];

  const allTriggers = [
    ...TRIGGER_WORDS.high,
    ...TRIGGER_WORDS.medium,
    ...TRIGGER_WORDS.low,
  ];

  // Build a regex that matches whole trigger words (case-insensitive)
  const pattern = new RegExp(`\\b(${allTriggers.join('|')})\\b`, 'gi');
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: text.slice(lastIndex, match.index), isTrigger: false });
    }
    parts.push({ text: match[0], isTrigger: true });
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), isTrigger: false });
  }

  return parts;
}

/**
 * Calculate the composite risk score (0-100).
 * Inputs: sentimentScore (0-100), keywordImpact (0-100),
 *         sleepHours, activityLevel ('low'|'medium'|'high'),
 *         socialLevel ('low'|'medium'|'high'), moodHistory (array of scores)
 */
export function calculateRiskScore({
  sentimentScore = 50,
  keywordImpact = 0,
  sleepHours = 7,
  activityLevel = 'medium',
  socialLevel = 'medium',
  moodHistory = [],
}) {
  let riskScore = 0;

  // Rule: sleep < 6 -> +20
  const sleepImpact = sleepHours < 6 ? 20 : 0;
  riskScore += sleepImpact;

  // Rule: sentiment is negative (sentimentScore < 40) -> +30
  const sentimentImpact = sentimentScore < 40 ? 30 : 0;
  riskScore += sentimentImpact;

  // Rule: activity is low -> +15
  const activityImpact = activityLevel === 'low' ? 15 : 0;
  riskScore += activityImpact;

  // Additional realistic factors:
  const kwImpact = Math.round((keywordImpact / 100) * 20); // up to +20 risk based on severe keywords
  riskScore += kwImpact;

  let streakImpact = 0;
  if (moodHistory.length >= 3) {
    const recent = moodHistory.slice(-5);
    const lowCount = recent.filter(m => m <= 35).length;
    if (lowCount >= 4) streakImpact = 15;
    else if (lowCount >= 2) streakImpact = 5;
  }
  riskScore += streakImpact;

  riskScore = Math.max(0, Math.min(100, riskScore));

  return {
    riskScore,
    breakdown: {
      sentiment: sentimentImpact,
      keyword: kwImpact,
      sleep: sleepImpact,
      activity: activityImpact,
      streak: streakImpact,
    },
  };
}

/**
 * Return a risk level label and color based on score.
 */
export function getRiskLevel(score) {
  if (score >= 80) return { level: 'Critical', color: '#ef4444' };
  if (score >= 60) return { level: 'High', color: '#f87171' };
  if (score >= 40) return { level: 'Medium', color: '#fbbf24' };
  if (score >= 20) return { level: 'Low', color: '#34d399' };
  return { level: 'Minimal', color: '#22d3ee' };
}

/**
 * Generate dynamic AI-like insights based on current state.
 */
export function generateInsights({
  sentiment,
  sleepHours,
  activityLevel,
  socialLevel,
  moodHistory,
  riskScore,
  triggerWords,
}) {
  const insights = [];

  // Mood streak insights
  if (moodHistory.length >= 3) {
    const recent = moodHistory.slice(-7);
    const lowDays = recent.filter(m => m <= 35).length;
    if (lowDays >= 4) {
      insights.push({
        icon: '📉',
        text: `You've been feeling low for ${lowDays} consecutive days. Consider reaching out to someone you trust.`,
        type: 'warning',
      });
    } else if (lowDays >= 2) {
      insights.push({
        icon: '📊',
        text: `Your mood has been below average for ${lowDays} of the last ${recent.length} days.`,
        type: 'info',
      });
    }

    // Sudden drop detection
    if (recent.length >= 2) {
      const last = recent[recent.length - 1];
      const prev = recent[recent.length - 2];
      if (prev - last > 25) {
        insights.push({
          icon: '⚡',
          text: 'A sudden drop in mood has been detected. Pay attention to what might have triggered this change.',
          type: 'warning',
        });
      }
    }
  }

  // Sleep insight
  if (sleepHours < 6) {
    insights.push({
      icon: '🌙',
      text: `Low sleep (${sleepHours}h) may be significantly affecting your mood and cognitive function.`,
      type: 'warning',
    });
  } else if (sleepHours < 7) {
    insights.push({
      icon: '😴',
      text: 'Your sleep is slightly below the recommended 7-9 hours. Try to improve your sleep routine.',
      type: 'info',
    });
  }

  // Activity insight
  if (activityLevel === 'low') {
    insights.push({
      icon: '🏃',
      text: 'Low physical activity detected. Even a short walk can boost your mood significantly.',
      type: 'info',
    });
  }

  // Social interaction
  if (socialLevel === 'low') {
    insights.push({
      icon: '👥',
      text: 'Low social interaction can contribute to feelings of isolation. Consider connecting with someone today.',
      type: 'info',
    });
  }

  // Sentiment / trigger words
  if (sentiment === 'Negative') {
    insights.push({
      icon: '🧠',
      text: 'Negative sentiment pattern detected in your journal. Writing about your feelings is a healthy coping mechanism.',
      type: 'warning',
    });
  }

  if (triggerWords && triggerWords.length > 0) {
    const highSev = triggerWords.filter(t => t.severity === 'high');
    if (highSev.length > 0) {
      insights.push({
        icon: '🚨',
        text: 'High-severity keywords detected. Please remember that professional help is always available.',
        type: 'critical',
      });
    }
  }

  // Positive reinforcement
  if (riskScore < 20) {
    insights.push({
      icon: '✨',
      text: 'Great job! Your mental health indicators look positive. Keep maintaining your healthy habits.',
      type: 'positive',
    });
  }

  return insights;
}

/**
 * Generate context-aware, personalized suggestions based on behavioral signals.
 * Each suggestion reads like it was written by a real wellness coach referencing your data.
 */
export function generateSuggestions({ sleepHours, activityLevel, sentimentScore, riskScore }) {
  const suggestions = [];

  if (sleepHours < 6) {
    suggestions.push({
      icon: '🌙',
      title: 'Improve Sleep Schedule',
      desc: `Based on your recent sleep of ${sleepHours}h, consider setting a consistent bedtime and avoiding screens 30 minutes before sleep.`,
    });
  } else if (sleepHours < 7) {
    suggestions.push({
      icon: '😴',
      title: 'Optimize Rest',
      desc: `You're sleeping ${sleepHours}h — slightly below the 7-9h recommended range. A small adjustment could noticeably improve your mood.`,
    });
  }

  if (activityLevel === 'low') {
    suggestions.push({
      icon: '🚶',
      title: 'Increase Movement',
      desc: 'Your activity levels seem low this week. Even a 15-minute walk outside can reduce stress and lift your mood.',
    });
  }

  if (sentimentScore < 40) {
    suggestions.push({
      icon: '💬',
      title: 'Reach Out',
      desc: 'Your recent entries indicate low mood. Talking to a friend, family member, or counselor can help — you don\'t have to go through this alone.',
    });
  } else if (sentimentScore < 55) {
    suggestions.push({
      icon: '📝',
      title: 'Keep Journaling',
      desc: 'Your sentiment is neutral but trending lower. Writing regularly helps process emotions and spot patterns early.',
    });
  }

  if (riskScore >= 60) {
    suggestions.push({
      icon: '🛡️',
      title: 'Prioritize Self-Care',
      desc: 'Multiple risk indicators are elevated. Focus on the basics today — sleep, nutrition, and one small positive action.',
    });
  }

  // Positive reinforcement when everything looks good
  if (suggestions.length === 0) {
    suggestions.push({
      icon: '🌟',
      title: 'You\'re Doing Well',
      desc: 'Your behavioral signals look healthy. Keep maintaining your current routine — consistency is key to long-term well-being.',
    });
  }

  return suggestions;
}

/**
 * Generate seed mood history for demo purposes.
 */
export function generateSeedMoodHistory() {
  const today = new Date();
  const history = [];
  for (let i = 9; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const score = Math.round(40 + Math.random() * 40); // 40-80 range
    history.push({
      date: date.toISOString().split('T')[0],
      label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score,
    });
  }
  return history;
}
