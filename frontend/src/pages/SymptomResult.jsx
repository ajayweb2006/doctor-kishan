import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { 
  AlertTriangle, 
  Stethoscope, 
  CheckCircle2, 
  PhoneCall, 
  Hospital, 
  RotateCcw, 
  ShieldCheck, 
  BookmarkCheck,
  ChevronRight
} from 'lucide-react';

export const SymptomResult = () => {
  const { state } = useLocation();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const evaluationData = state?.evaluation?.result;
  const symptomsChecked = state?.evaluation?.symptoms_checked || [];

  if (!evaluationData) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-6">
        <h2 className="text-2xl font-black text-slate-900">No Guidance Evaluation Found</h2>
        <p className="text-slate-600 font-medium">Please select your symptoms first to receive healthcare guidance.</p>
        <Link to="/symptom-checker" className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-2xl inline-block">
          Go to Symptom Checker
        </Link>
      </div>
    );
  }

  const isEmergency = evaluationData.risk_level === 'EMERGENCY';
  const isDoctorVisit = evaluationData.risk_level === 'DOCTOR_VISIT';

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      {/* Risk Header Card */}
      <section className={`rounded-3xl p-8 border-2 shadow-lg space-y-4 ${
        isEmergency
          ? 'bg-red-50 border-red-500 text-red-950'
          : isDoctorVisit
          ? 'bg-amber-50 border-amber-400 text-amber-950'
          : 'bg-emerald-50 border-emerald-500 text-emerald-950'
      }`}>
        <div className="flex items-center gap-4">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-black shrink-0 ${
            isEmergency ? 'bg-red-600 text-white animate-pulse' :
            isDoctorVisit ? 'bg-amber-500 text-white' :
            'bg-emerald-600 text-white'
          }`}>
            {isEmergency ? '🚨' : isDoctorVisit ? '🩺' : '🍃'}
          </div>

          <div>
            <span className={`px-3 py-1 rounded-xl text-xs font-black uppercase tracking-wider ${
              isEmergency ? 'bg-red-200 text-red-900' :
              isDoctorVisit ? 'bg-amber-200 text-amber-900' :
              'bg-emerald-200 text-emerald-900'
            }`}>
              {evaluationData.risk_level.replace('_', ' ')}
            </span>
            <h1 className="text-3xl font-black mt-1 leading-tight">{evaluationData.title}</h1>
          </div>
        </div>

        <p className="text-lg font-bold leading-relaxed">{evaluationData.summary}</p>

        {/* Primary Action Callout */}
        <div className="p-4 rounded-2xl bg-white/80 border border-slate-200 font-extrabold text-base flex items-center gap-3">
          <CheckCircle2 className={`w-6 h-6 shrink-0 ${
            isEmergency ? 'text-red-600' : isDoctorVisit ? 'text-amber-600' : 'text-emerald-600'
          }`} />
          <span>Recommended Action: {evaluationData.recommended_action}</span>
        </div>
      </section>

      {/* Emergency Immediate Action Bar */}
      {isEmergency && (
        <section className="bg-red-600 text-white p-6 rounded-3xl shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black">Call 108 Emergency Ambulance</h3>
            <p className="text-sm font-medium text-red-100">Toll-free 24x7 emergency medical transport across India.</p>
          </div>
          <a
            href="tel:108"
            className="px-8 py-4 bg-white hover:bg-slate-100 text-red-600 font-black text-xl rounded-2xl shadow-md flex items-center gap-3 shrink-0 active:scale-95 transition-transform"
          >
            <PhoneCall className="w-6 h-6" />
            <span>Dial 108 Now</span>
          </a>
        </section>
      )}

      {/* Danger Warning Signs Checklist */}
      {evaluationData.warning_signs && evaluationData.warning_signs.length > 0 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
            <span>Warning Danger Signs to Watch For</span>
          </h3>

          <ul className="space-y-3">
            {evaluationData.warning_signs.map((sign, idx) => (
              <li key={idx} className="flex items-start gap-3 p-3 bg-red-50/50 rounded-xl border border-red-100 text-slate-800 font-medium text-base">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0 mt-2" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* General Self Care Tips */}
      {evaluationData.self_care_tips && evaluationData.self_care_tips.length > 0 && (
        <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <span>General Self-Care Tips</span>
          </h3>

          <ul className="space-y-3">
            {evaluationData.self_care_tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-3 p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 text-slate-800 font-medium text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Symptoms Selected Summary */}
      <section className="bg-slate-100 rounded-2xl p-4 text-xs font-bold text-slate-600">
        Symptoms checked: {symptomsChecked.join(', ')}
      </section>

      {/* Permanent Medical Disclaimer Notice */}
      <section className="bg-amber-50 border border-amber-300 rounded-2xl p-5 text-amber-950 text-xs font-bold space-y-1">
        <p className="uppercase tracking-wider text-amber-800">Medical Safety Disclaimer</p>
        <p>{evaluationData.disclaimer}</p>
      </section>

      {/* Bottom Navigation Buttons */}
      <section className="flex flex-col sm:flex-row gap-4 justify-between pt-4">
        <button
          onClick={() => navigate('/symptom-checker')}
          className="touch-target px-6 py-3 border border-slate-300 font-bold rounded-2xl text-slate-800 bg-white flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Check Symptoms Again</span>
        </button>

        <Link
          to="/find-healthcare"
          className="touch-target px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-md flex items-center justify-center gap-2"
        >
          <Hospital className="w-5 h-5" />
          <span>Find Nearby Healthcare Center</span>
          <ChevronRight className="w-5 h-5" />
        </Link>
      </section>

    </div>
  );
};
