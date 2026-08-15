import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import * as Icons from 'lucide-react';

export const SymptomCard = ({ symptom, isSelected, onToggle }) => {
  const { language } = useLanguage();

  // Get local translated name
  const nameDisplay = 
    language === 'kn' && symptom.name_kn ? symptom.name_kn :
    language === 'hi' && symptom.name_hi ? symptom.name_hi :
    symptom.name;

  // Dynamically map icon component if found
  const IconComponent = Icons[symptom.icon_name] || Icons.Activity;

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`touch-target p-5 rounded-3xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between select-none relative ${
        isSelected
          ? 'bg-emerald-50 border-emerald-600 shadow-md ring-2 ring-emerald-600/30'
          : 'bg-white border-slate-200 hover:border-emerald-300 shadow-xs'
      }`}
    >
      {/* Top row: Checkbox & Severity badge */}
      <div className="flex items-center justify-between w-full mb-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
          isSelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-slate-50'
        }`}>
          {isSelected && <CheckCircle2 className="w-6 h-6" />}
        </div>

        {symptom.severity_level === 3 && (
          <span className="px-2.5 py-0.5 bg-red-100 text-red-700 font-extrabold text-xs rounded-full flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Urgent</span>
          </span>
        )}
      </div>

      {/* Symptom Icon & Name */}
      <div className="flex items-center gap-4">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
          isSelected ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-800'
        }`}>
          <IconComponent className="w-8 h-8" />
        </div>

        <div>
          <h4 className="text-xl font-black text-slate-900 leading-tight">
            {nameDisplay}
          </h4>
          {language !== 'en' && symptom.name && (
            <p className="text-xs font-semibold text-slate-500 mt-0.5">{symptom.name}</p>
          )}
        </div>
      </div>
    </button>
  );
};
