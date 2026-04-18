import PageHeader from '../components/PageHeader';
import JournalInput from '../components/JournalInput';
import BehavioralInputs from '../components/BehavioralInputs';
import RiskMeter from '../components/RiskMeter';
import RiskBreakdown from '../components/RiskBreakdown';
import EmergencyAlert from '../components/EmergencyAlert';

export default function Analyze({ 
  riskScore, 
  onAnalyze, 
  lastAnalysis, 
  sleepHours, 
  setSleepHours, 
  activityLevel, 
  setActivityLevel, 
  socialLevel, 
  setSocialLevel,
  breakdown
}) {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title="Risk Analysis" 
        subtitle="Log your journal and behaviors for detailed analysis."
        riskScore={riskScore}
      />

      <div>
        <EmergencyAlert riskScore={riskScore} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6 stagger">
          <JournalInput onAnalyze={onAnalyze} lastAnalysis={lastAnalysis} />
          <BehavioralInputs
            sleepHours={sleepHours}
            setSleepHours={setSleepHours}
            activityLevel={activityLevel}
            setActivityLevel={setActivityLevel}
            socialLevel={socialLevel}
            setSocialLevel={setSocialLevel}
          />
        </div>
        <div className="space-y-6 stagger">
          <RiskMeter score={riskScore} />
          <RiskBreakdown breakdown={breakdown} />
        </div>
      </div>
    </div>
  );
}
