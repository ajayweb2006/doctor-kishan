import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { symptomService } from '../services/symptomService';
import { useLanguage } from '../hooks/useLanguage';
import { SymptomCard } from '../components/SymptomCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { 
  Stethoscope, 
  ArrowRight, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle,
  ShieldCheck
} from 'lucide-react';

export const SymptomChecker = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [symptoms, setSymptoms] = useState([]);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [step, setStep] = useState(1); // 1 = Symptom selection, 2 = Followup details

  const [followup, setFollowup] = useState({
    age_group: 'adult',
    duration: '1_3_days',
    severity: 'moderate',
    temperature: 'normal',
    is_pregnant: false
  });

  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSymptoms = async () => {
      try {
        const data = await symptomService.getSymptoms();
        setSymptoms(data);
      } catch (err) {
        setError("Unable to load symptoms list. Please check internet connection.");
      } finally {
        setLoading(false);
      }
    };
    fetchSymptoms();
  }, []);

  const toggleSymptom = (name) => {
    if (selectedSymptoms.includes(name)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== name));
    } else {
      setSelectedSymptoms([...selectedSymptoms, name]);
    }
  };

  const handleFollowupChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFollowup({ ...followup, [e.target.name]: value });
  };

  const handleEvaluate = async () => {
    if (selectedSymptoms.length === 0) {
      alert("Please select at least one symptom.");
      return;
    }

    setEvaluating(true);
    setError(null);

    try {
      const payload = {
        symptoms: selectedSymptoms,
        ...followup
      };
      const response = await symptomService.evaluateSymptoms(payload);
      navigate('/symptom-result', { state: { evaluation: response } });
    } catch (err) {
      setError("Evaluation failed. Please try again.");
    } finally {
      setEvaluating(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading symptom checker..." />;
  if (error && step === 1 && symptoms.length === 0) return <ErrorMessage message={error} />;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header Banner */}
      <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center text-3xl font-bold">
            🩺
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900">{t('how_are_you_feeling')}</h1>
            <p className="text-slate-600 font-medium text-base">
              {t('select_symptoms_desc')}
            </p>
          </div>
        </div>

        {/* Safety Disclaimer Banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-amber-900 text-xs font-semibold">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <span>
            {t('disclaimer_notice')}
          </span>
        </div>
      </section>

      {/* Step 1: Select Symptoms Grid */}
      {step === 1 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">
              Select Symptoms ({selectedSymptoms.length} selected)
            </h2>

            {selectedSymptoms.length > 0 && (
              <button
                onClick={() => setSelectedSymptoms([])}
                className="text-xs font-bold text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('clear_all')}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {symptoms.map((sym) => (
              <SymptomCard
                key={sym.id}
                symptom={sym}
                isSelected={selectedSymptoms.includes(sym.name)}
                onToggle={() => toggleSymptom(sym.name)}
              />
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 flex justify-end">
            <Button
              variant="primary"
              size="lg"
              disabled={selectedSymptoms.length === 0}
              onClick={() => setStep(2)}
              icon={ArrowRight}
            >
              {t('next_step')} ({selectedSymptoms.length})
            </Button>
          </div>
        </section>
      )}

      {/* Step 2: Followup Details */}
      {step === 2 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6 animate-fade-in">
          <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-purple-600" />
              <span>A Few Simple Questions</span>
            </h2>
            <button
              onClick={() => setStep(1)}
              className="text-sm font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              ← Back to Symptoms
            </button>
          </div>

          <div className="bg-purple-50 p-4 rounded-2xl border border-purple-100 text-purple-950 font-bold text-sm">
            Selected Symptoms: {selectedSymptoms.join(', ')}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Select
              label="Age Group:"
              name="age_group"
              value={followup.age_group}
              onChange={handleFollowupChange}
              options={[
                { value: 'infant', label: '👶 Infant (Under 2 years)' },
                { value: 'child', label: '🧒 Child (2 - 12 years)' },
                { value: 'adult', label: '🧑 Adult (13 - 60 years)' },
                { value: 'elderly', label: '👴 Elderly (Above 60 years)' },
              ]}
            />

            <Select
              label="How long have you felt this way?"
              name="duration"
              value={followup.duration}
              onChange={handleFollowupChange}
              options={[
                { value: '1_day', label: 'Just today (1 day)' },
                { value: '1_3_days', label: '1 to 3 days' },
                { value: '4_7_days', label: '4 to 7 days' },
                { value: 'over_1_week', label: 'More than 1 week' },
              ]}
            />

            <Select
              label="Symptom Intensity / Severity:"
              name="severity"
              value={followup.severity}
              onChange={handleFollowupChange}
              options={[
                { value: 'mild', label: '🍃 Mild (Able to do routine tasks)' },
                { value: 'moderate', label: '⚠️ Moderate (Uncomfortable)' },
                { value: 'severe', label: '🚨 Severe (Unable to rest or work)' },
              ]}
            />

            <Select
              label="Body Temperature (Fever Level):"
              name="temperature"
              value={followup.temperature}
              onChange={handleFollowupChange}
              options={[
                { value: 'normal', label: 'Normal (No fever)' },
                { value: 'mild_fever', label: 'Mild Fever (99°F - 101°F)' },
                { value: 'high_fever', label: 'High Fever (Above 102°F)' },
              ]}
            />
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-2xl cursor-pointer">
              <input
                type="checkbox"
                name="is_pregnant"
                checked={followup.is_pregnant}
                onChange={handleFollowupChange}
                className="w-6 h-6 text-purple-600 rounded-lg focus:ring-purple-500 cursor-pointer"
              />
              <span className="font-bold text-slate-800 text-sm">
                Check this if the individual is currently pregnant
              </span>
            </label>
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-end">
            <button
              onClick={() => setStep(1)}
              className="touch-target px-6 py-3 border border-slate-300 font-bold rounded-2xl text-slate-700 cursor-pointer"
            >
              Change Symptoms
            </button>
            <Button
              variant="primary"
              size="lg"
              onClick={handleEvaluate}
              disabled={evaluating}
              icon={CheckCircle2}
            >
              {evaluating ? "Evaluating Guidance..." : t('evaluate_now')}
            </Button>
          </div>
        </section>
      )}

    </div>
  );
};
