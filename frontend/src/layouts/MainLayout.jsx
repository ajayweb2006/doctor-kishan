import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { Home as HomeIcon, Hospital, Stethoscope, PhoneCall, User } from 'lucide-react';

export const MainLayout = ({ children }) => {
  const { t } = useLanguage();
  const location = useLocation();

  const isBottomActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-12">
        {children}
      </main>

      <Footer />

      {/* Mobile Bottom Navigation Bar (Rural Mobile First Usability) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-2 py-2 flex items-center justify-around shadow-2xl">
        <Link
          to="/"
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-bold transition-colors ${
            isBottomActive('/') ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600'
          }`}
        >
          <HomeIcon className="w-6 h-6 mb-0.5" />
          <span>{t('home')}</span>
        </Link>

        <Link
          to="/find-healthcare"
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-bold transition-colors ${
            isBottomActive('/find-healthcare') ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600'
          }`}
        >
          <Hospital className="w-6 h-6 mb-0.5" />
          <span>{t('healthcare')}</span>
        </Link>

        <Link
          to="/symptom-checker"
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-bold transition-colors ${
            isBottomActive('/symptom-checker') ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600'
          }`}
        >
          <Stethoscope className="w-6 h-6 mb-0.5" />
          <span>{t('symptoms')}</span>
        </Link>

        <Link
          to="/emergency"
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-black transition-colors text-red-600 ${
            isBottomActive('/emergency') ? 'bg-red-50' : ''
          }`}
        >
          <PhoneCall className="w-6 h-6 mb-0.5 animate-pulse" />
          <span>Emergency</span>
        </Link>

        <Link
          to="/profile"
          className={`flex flex-col items-center py-1 px-3 rounded-xl text-xs font-bold transition-colors ${
            isBottomActive('/profile') ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600'
          }`}
        >
          <User className="w-6 h-6 mb-0.5" />
          <span>{t('profile')}</span>
        </Link>
      </div>
    </div>
  );
};
