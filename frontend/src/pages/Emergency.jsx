import React, { useState, useEffect } from 'react';
import { emergencyService } from '../services/emergencyService';
import { EmergencyCard } from '../components/EmergencyCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { 
  PhoneCall, 
  ShieldAlert, 
  AlertTriangle, 
  HeartPulse, 
  Building2, 
  Navigation,
  CheckCircle2
} from 'lucide-react';

export const Emergency = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const data = await emergencyService.getContacts();
        setContacts(data);
      } catch (err) {
        setError("Unable to load emergency contacts. Please call 108 directly.");
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  const emergencyWarningSigns = [
    "Severe difficulty breathing or gasping for air",
    "Severe chest pain or crushing pressure in chest",
    "Unconsciousness, fainting, or unresponsiveness",
    "Severe uncontrolled bleeding from injuries",
    "Seizure, convulsions, or body stiffness",
    "Sudden face drooping, arm weakness, or slurred speech (Stroke)",
    "Severe snake bite, scorpion sting, or poison consumption"
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      {/* Big Emergency Alert Banner */}
      <section className="bg-red-600 text-white rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto text-4xl animate-bounce">
          🚨
        </div>

        <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
          NEED EMERGENCY HELP NOW?
        </h1>

        <p className="text-xl sm:text-2xl font-bold text-red-100 max-w-2xl mx-auto leading-relaxed">
          If you or someone near you has severe life-threatening symptoms, call <strong>108</strong> immediately.
        </p>

        {/* 1-Tap National Call Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="tel:108"
            className="touch-target px-8 py-5 bg-white text-red-600 hover:bg-slate-100 font-black text-2xl rounded-2xl shadow-xl flex items-center justify-center gap-3 cursor-pointer active:scale-95 transition-transform"
          >
            <PhoneCall className="w-8 h-8" />
            <span>Call 108 Ambulance</span>
          </a>

          <a
            href="tel:104"
            className="touch-target px-8 py-5 bg-red-800 text-white hover:bg-red-900 font-black text-xl rounded-2xl shadow-lg flex items-center justify-center gap-3 cursor-pointer active:scale-95 transition-transform"
          >
            <PhoneCall className="w-6 h-6" />
            <span>Call 104 Doctor Advice</span>
          </a>
        </div>
      </section>

      {/* Critical Warning Signs Checklist */}
      <section className="bg-amber-50 border-2 border-amber-400 rounded-3xl p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0" />
          <h2 className="text-2xl font-black text-amber-950">
            Emergency Warning Signs
          </h2>
        </div>

        <p className="text-amber-900 font-medium text-base">
          Do not delay care if any of the following critical warning symptoms are present:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {emergencyWarningSigns.map((sign, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl border border-amber-200 flex items-start gap-3 text-slate-900 font-bold text-sm shadow-xs">
              <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>{sign}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Contacts List */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <span>Verified Emergency Helplines & Centers</span>
        </h2>

        {loading ? (
          <LoadingSpinner message="Loading emergency contacts..." />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contacts.map((contact) => (
              <EmergencyCard key={contact.id} contact={contact} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
