import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { PhoneCall, ShieldAlert, Ambulance, Building2, ShieldCheck } from 'lucide-react';

export const EmergencyCard = ({ contact }) => {
  const { language } = useLanguage();

  const titleDisplay = 
    language === 'kn' && contact.title_kn ? contact.title_kn :
    language === 'hi' && contact.title_hi ? contact.title_hi :
    contact.title;

  const handleCall = () => {
    window.location.href = `tel:${contact.number}`;
  };

  return (
    <div className="bg-white border-2 border-red-200 rounded-3xl p-6 shadow-md hover:shadow-lg transition-all space-y-4 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-3 py-1 bg-red-100 text-red-800 font-extrabold text-xs rounded-xl uppercase tracking-wider">
            {contact.category_display || contact.category}
          </span>
          <span className="text-xs font-bold text-slate-500">{contact.district}</span>
        </div>

        <h3 className="text-2xl font-black text-slate-900 leading-tight mb-2">
          {titleDisplay}
        </h3>

        <p className="text-slate-600 text-sm font-medium leading-relaxed">
          {contact.description}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <button
          onClick={handleCall}
          className="w-full touch-target py-4 bg-red-600 hover:bg-red-700 text-white font-black text-xl rounded-2xl shadow-md flex items-center justify-center gap-3 cursor-pointer active:scale-95 transition-transform"
        >
          <PhoneCall className="w-6 h-6 animate-bounce" />
          <span>Call {contact.number}</span>
        </button>
      </div>
    </div>
  );
};
