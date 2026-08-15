import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const Disclaimer = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6 animate-fade-in">
      <div className="bg-white rounded-3xl border-2 border-amber-300 p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <AlertTriangle className="w-10 h-10 text-amber-600" />
          <h1 className="text-3xl font-black text-slate-900">Medical Safety & Disclaimer</h1>
        </div>

        <div className="prose prose-slate text-slate-800 text-base leading-relaxed space-y-4 font-medium">
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-950 font-bold">
            IMPORTANT: Doctor Kishan is a digital healthcare guidance and navigation platform. It does NOT provide a medical diagnosis or replace a qualified doctor.
          </div>

          <h3 className="text-lg font-bold text-slate-900">Emergency Symptoms</h3>
          <p>
            If you or a family member experience emergency warning signs such as severe chest pain, extreme breathlessness, unconsciousness, uncontrolled bleeding, or sudden stroke symptoms, DO NOT rely on an app. Call <strong>108 Ambulance</strong> or go immediately to the nearest hospital emergency department.
          </p>

          <h3 className="text-lg font-bold text-slate-900">No Prescription Advice</h3>
          <p>
            Doctor Kishan does not prescribe prescription medicines or dosages. All medicine purchases should be done under the consultation of a registered medical practitioner.
          </p>
        </div>
      </div>
    </div>
  );
};
