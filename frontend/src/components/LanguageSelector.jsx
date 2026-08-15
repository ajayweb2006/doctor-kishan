import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Globe } from 'lucide-react';

export const LanguageSelector = ({ className = "" }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`flex items-center gap-1 bg-emerald-50 border border-emerald-200 p-1 rounded-xl ${className}`}>
      <Globe className="w-4 h-4 text-emerald-700 ml-2 hidden sm:block" />
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 rounded-lg font-semibold text-sm transition-colors cursor-pointer ${
          language === 'en'
            ? 'bg-emerald-600 text-white shadow-sm'
            : 'text-emerald-900 hover:bg-emerald-100'
        }`}
      >
        English
      </button>
      <button
        onClick={() => setLanguage('kn')}
        className={`px-3 py-1.5 rounded-lg font-semibold text-sm transition-colors cursor-pointer ${
          language === 'kn'
            ? 'bg-emerald-600 text-white shadow-sm'
            : 'text-emerald-900 hover:bg-emerald-100'
        }`}
      >
        ಕನ್ನಡ
      </button>
      <button
        onClick={() => setLanguage('hi')}
        className={`px-3 py-1.5 rounded-lg font-semibold text-sm transition-colors cursor-pointer ${
          language === 'hi'
            ? 'bg-emerald-600 text-white shadow-sm'
            : 'text-emerald-900 hover:bg-emerald-100'
        }`}
      >
        हिंदी
      </button>
    </div>
  );
};
