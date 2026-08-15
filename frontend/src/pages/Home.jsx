import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { 
  Hospital, 
  Pill, 
  Stethoscope, 
  PhoneCall, 
  BookOpen, 
  AlertTriangle, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  MapPin,
  HeartPulse
} from 'lucide-react';

export const Home = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-12">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
        <div className="max-w-3xl relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/30 backdrop-blur-md rounded-full border border-emerald-300/30 text-emerald-100 font-bold text-sm">
            <span>🇮🇳 Indian Rural Healthcare Assistance Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Doctor Kishan
          </h1>
          <p className="text-xl sm:text-2xl font-bold text-emerald-100">
            "{t('tagline')}"
          </p>

          <p className="text-emerald-50 text-base sm:text-lg leading-relaxed max-w-2xl font-medium">
            Doctor Kishan helps you find nearby hospitals, pharmacies, diagnostic labs, and understand common symptoms in simple language.
          </p>

          {/* Prominent Emergency Button in Hero */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              to="/emergency"
              className="touch-target px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-black text-xl rounded-2xl shadow-lg flex items-center gap-3 animate-pulse active:scale-95 transition-transform"
            >
              <PhoneCall className="w-7 h-7" />
              <span>🚨 {t('emergency_now')}</span>
            </Link>

            <Link
              to="/symptom-checker"
              className="touch-target px-8 py-4 bg-white hover:bg-slate-100 text-emerald-900 font-black text-xl rounded-2xl shadow-md flex items-center gap-3 active:scale-95 transition-transform"
            >
              <Stethoscope className="w-7 h-7 text-emerald-600" />
              <span>{t('check_symptoms')}</span>
            </Link>
          </div>
        </div>

        {/* Decorative background circle */}
        <div className="absolute -right-12 -bottom-12 w-96 h-96 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      </section>

      {/* Prominent Disclaimer Banner */}
      <section className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-200 text-amber-900 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-amber-950 font-extrabold text-lg">
              Medical Safety & Guidance Notice
            </h3>
            <p className="text-amber-900 font-medium text-base leading-relaxed">
              Doctor Kishan helps you find healthcare services and understand common health concerns. For serious or emergency symptoms, contact a qualified medical professional or call <strong>108 Ambulance</strong> immediately.
            </p>
          </div>
        </div>
      </section>

      {/* BIG 5 PRIMARY ACTION BUTTONS (Rural Accessibility First) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <span>What do you need help with today?</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Button 1: Find Hospital */}
          <Link
            to="/find-healthcare?type=hospital"
            className="touch-target card-accessible p-6 bg-gradient-to-br from-white to-emerald-50/50 border-2 border-emerald-200 hover:border-emerald-500 rounded-3xl flex flex-col justify-between space-y-4 group active:scale-95 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-3xl font-black shadow-md group-hover:scale-110 transition-transform">
                🏥
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-xl font-bold text-xs">Verified Hospitals</span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                {t('find_hospital')}
              </h3>
              <p className="text-slate-600 text-sm font-medium mt-1">
                Locate nearest government hospitals, PHCs, CHCs, and private emergency rooms.
              </p>
            </div>
            <div className="flex items-center text-emerald-700 font-extrabold text-base">
              <span>Search Hospitals</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
            </div>
          </Link>

          {/* Button 2: Find Pharmacy */}
          <Link
            to="/find-healthcare?type=pharmacy"
            className="touch-target card-accessible p-6 bg-gradient-to-br from-white to-blue-50/50 border-2 border-blue-200 hover:border-blue-500 rounded-3xl flex flex-col justify-between space-y-4 group active:scale-95 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-3xl font-black shadow-md group-hover:scale-110 transition-transform">
                💊
              </div>
              <span className="px-3 py-1 bg-blue-100 text-blue-900 rounded-xl font-bold text-xs">Generic & Local</span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-700 transition-colors">
                {t('find_pharmacy')}
              </h3>
              <p className="text-slate-600 text-sm font-medium mt-1">
                Find medical stores, Jan Aushadhi generic shops, and essential medicine stocks.
              </p>
            </div>
            <div className="flex items-center text-blue-700 font-extrabold text-base">
              <span>Find Medicines</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
            </div>
          </Link>

          {/* Button 3: Check Symptoms */}
          <Link
            to="/symptom-checker"
            className="touch-target card-accessible p-6 bg-gradient-to-br from-white to-purple-50/50 border-2 border-purple-200 hover:border-purple-500 rounded-3xl flex flex-col justify-between space-y-4 group active:scale-95 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="w-16 h-16 rounded-2xl bg-purple-600 text-white flex items-center justify-center text-3xl font-black shadow-md group-hover:scale-110 transition-transform">
                🩺
              </div>
              <span className="px-3 py-1 bg-purple-100 text-purple-900 rounded-xl font-bold text-xs">Visual & Easy</span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-purple-700 transition-colors">
                {t('check_symptoms')}
              </h3>
              <p className="text-slate-600 text-sm font-medium mt-1">
                Select your symptoms with large buttons and get safe, rule-based health guidance.
              </p>
            </div>
            <div className="flex items-center text-purple-700 font-extrabold text-base">
              <span>Check Symptoms</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
            </div>
          </Link>

          {/* Button 4: Emergency Help */}
          <Link
            to="/emergency"
            className="touch-target card-accessible p-6 bg-gradient-to-br from-white to-red-50/50 border-2 border-red-300 hover:border-red-600 rounded-3xl flex flex-col justify-between space-y-4 group active:scale-95 transition-all shadow-md hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="w-16 h-16 rounded-2xl bg-red-600 text-white flex items-center justify-center text-3xl font-black shadow-md group-hover:scale-110 transition-transform animate-pulse">
                🚨
              </div>
              <span className="px-3 py-1 bg-red-100 text-red-900 rounded-xl font-bold text-xs">24x7 Helplines</span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-red-600 group-hover:text-red-700 transition-colors">
                {t('emergency')}
              </h3>
              <p className="text-slate-600 text-sm font-medium mt-1">
                Immediate 1-tap dial for 108 Ambulance, 104 Helpline, 102 Mother-Child vehicle.
              </p>
            </div>
            <div className="flex items-center text-red-600 font-extrabold text-base">
              <span>Call Emergency</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
            </div>
          </Link>

          {/* Button 5: Health Information */}
          <Link
            to="/health-information"
            className="touch-target card-accessible p-6 bg-gradient-to-br from-white to-teal-50/50 border-2 border-teal-200 hover:border-teal-500 rounded-3xl flex flex-col justify-between space-y-4 group active:scale-95 transition-all shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div className="w-16 h-16 rounded-2xl bg-teal-600 text-white flex items-center justify-center text-3xl font-black shadow-md group-hover:scale-110 transition-transform">
                📖
              </div>
              <span className="px-3 py-1 bg-teal-100 text-teal-900 rounded-xl font-bold text-xs">Simple Language</span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-teal-700 transition-colors">
                {t('health_info')}
              </h3>
              <p className="text-slate-600 text-sm font-medium mt-1">
                Read simple guides on Maternal care, Child nutrition, Fever home care, and First aid.
              </p>
            </div>
            <div className="flex items-center text-teal-700 font-extrabold text-base">
              <span>Explore Guides</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
            </div>
          </Link>

        </div>
      </section>

      {/* How Doctor Kishan Works */}
      <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-slate-900">How Doctor Kishan Helps You</h2>
          <p className="text-slate-600 font-medium text-base">
            Designed for rural citizens in villages and small towns with minimal text and clear icons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          <div className="text-center space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mx-auto text-2xl font-bold">
              1
            </div>
            <h3 className="text-xl font-black text-slate-900">Choose Your Language</h3>
            <p className="text-slate-600 text-sm font-medium">
              Switch easily between English, Kannada (ಕನ್ನಡ), and Hindi (हिंदी) anytime.
            </p>
          </div>

          <div className="text-center space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mx-auto text-2xl font-bold">
              2
            </div>
            <h3 className="text-xl font-black text-slate-900">Select Symptoms</h3>
            <p className="text-slate-600 text-sm font-medium">
              Tap large icons like Fever, Cough, or Stomach Pain without typing long medical words.
            </p>
          </div>

          <div className="text-center space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center mx-auto text-2xl font-bold">
              3
            </div>
            <h3 className="text-xl font-black text-slate-900">Find Nearby Care</h3>
            <p className="text-slate-600 text-sm font-medium">
              Get immediate directions and call numbers of nearest government PHCs and verified clinics.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
