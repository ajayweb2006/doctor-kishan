import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Privacy = () => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6 animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
          <ShieldCheck className="w-10 h-10 text-emerald-600" />
          <h1 className="text-3xl font-black text-slate-900">Privacy Policy</h1>
        </div>

        <div className="prose prose-slate text-slate-700 text-base leading-relaxed space-y-4 font-medium">
          <p>
            Doctor Kishan is committed to respecting user privacy and securing personal data for rural citizens.
          </p>

          <h3 className="text-lg font-bold text-slate-900">1. Data Storage</h3>
          <p>
            We store basic profile data (Full Name, Village/Town, District, Mobile Number, Preferred Language) to provide personalized healthcare guidance and nearby facility search.
          </p>

          <h3 className="text-lg font-bold text-slate-900">2. Health Checks History</h3>
          <p>
            Logged-in users can view their past symptom check history. Users have complete control to delete any saved health check record at any time.
          </p>

          <h3 className="text-lg font-bold text-slate-900">3. Geolocation Data</h3>
          <p>
            Browser location permission is optional. When granted, your coordinates are used solely to sort nearby healthcare facilities by distance and are not shared with third parties.
          </p>
        </div>
      </div>
    </div>
  );
};
