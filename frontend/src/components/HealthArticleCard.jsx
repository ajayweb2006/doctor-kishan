import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { BookOpen, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';

export const HealthArticleCard = ({ article, onClick }) => {
  const { language } = useLanguage();

  const titleDisplay = 
    language === 'kn' && article.title_kn ? article.title_kn :
    language === 'hi' && article.title_hi ? article.title_hi :
    article.title;

  const IconComponent = Icons[article.icon_name] || Icons.HeartPulse;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4 cursor-pointer group flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="px-3 py-1 bg-slate-100 text-slate-700 font-extrabold text-xs rounded-xl uppercase">
            {article.category_display || article.category}
          </span>
        </div>

        <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug mb-2">
          {titleDisplay}
        </h3>

        <p className="text-slate-600 text-sm font-medium line-clamp-3 leading-relaxed">
          {article.summary}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-emerald-700 font-extrabold text-sm">
        <span>Read Guide</span>
        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
};
