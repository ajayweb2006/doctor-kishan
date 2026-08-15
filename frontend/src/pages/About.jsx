import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Heart, ShieldCheck, Users, Stethoscope, AlertTriangle } from 'lucide-react';

export const About = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6 animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        
        <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-3xl font-bold">
            🩺
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900">About Doctor Kishan</h1>
            <p className="text-slate-600 font-medium text-sm">
              Digital Rural Healthcare Assistance Platform for India
            </p>
          </div>
        </div>

        <div className="prose prose-slate text-slate-700 font-medium text-base space-y-4 leading-relaxed">
          <p>
            <strong>Doctor Kishan</strong> is an educational full-stack digital healthcare assistance platform created specifically for villagers, farmers, and citizens living in rural India and small towns.
          </p>

          <h3 className="text-xl font-bold text-slate-900">Key Product Philosophy</h3>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Simple enough for a rural user:</strong> Uses large touch-friendly buttons, intuitive icons, and minimal text.</li>
            <li><strong>Useful enough to solve real problems:</strong> Locates nearest government Primary Health Centres (PHC), Community Health Centres (CHC), district hospitals, pharmacies, and emergency ambulances.</li>
            <li><strong>Safe enough to avoid pretending to replace doctors:</strong> Transparent rule-based symptom guidance engine with prominent medical safety disclaimers.</li>
            <li><strong>Multi-language support:</strong> Accessible in English, Kannada (ಕನ್ನಡ), and Hindi (हिंदी).</li>
          </ul>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-amber-900 text-sm font-semibold space-y-1">
            <h4 className="font-extrabold text-amber-950 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-700" />
              <span>Medical Safety & Educational Notice</span>
            </h4>
            <p>
              Doctor Kishan is an educational hackathon application. It provides general health information and facility navigation assistance. It does NOT provide a medical diagnosis or replace a qualified doctor. In case of severe or emergency symptoms, immediately call 108 Ambulance or visit your nearest hospital emergency room.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
