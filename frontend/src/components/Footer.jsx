import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { AlertTriangle, ShieldCheck, Heart } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-24 lg:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Prominent Medical Safety Disclaimer Box */}
        <div className="bg-slate-800/80 border-2 border-amber-500/50 rounded-2xl p-5 mb-10 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-amber-400 font-extrabold text-base mb-1 flex items-center gap-2">
                <span>{t('terms_disclaimer')}</span>
                <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-semibold">Important Safety Notice</span>
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t('disclaimer_notice')}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Column 1: Branding */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white text-xl font-bold">
                🩺
              </div>
              <span className="text-2xl font-black text-white">{t('app_title')}</span>
            </div>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              {t('footer_text')}
            </p>
            <div className="pt-2 flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Digital Rural Healthcare Assistance Platform • Educational Hackathon Project</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h5 className="text-white font-extrabold text-base mb-3">Quick Navigation</h5>
            <ul className="space-y-2 text-sm">
              <li><Link to="/find-healthcare" className="hover:text-emerald-400 transition-colors">{t('find_hospital')}</Link></li>
              <li><Link to="/symptom-checker" className="hover:text-emerald-400 transition-colors">{t('check_symptoms')}</Link></li>
              <li><Link to="/emergency" className="hover:text-red-400 font-bold transition-colors">{t('emergency')}</Link></li>
              <li><Link to="/health-information" className="hover:text-emerald-400 transition-colors">{t('health_info')}</Link></li>
            </ul>
          </div>

          {/* Column 3: Platform Info */}
          <div>
            <h5 className="text-white font-extrabold text-base mb-3">Platform Information</h5>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">{t('about_us')}</Link></li>
              <li><Link to="/privacy" className="hover:text-emerald-400 transition-colors">{t('privacy_policy')}</Link></li>
              <li><Link to="/disclaimer" className="hover:text-emerald-400 transition-colors">{t('terms_disclaimer')}</Link></li>
              <li><Link to="/provider" className="hover:text-blue-400 transition-colors">{t('provider_portal')}</Link></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Doctor Kishan Rural Healthcare Platform. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Built for accessibility & rural wellness in India</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          </p>
        </div>

      </div>
    </footer>
  );
};
