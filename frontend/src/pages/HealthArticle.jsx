import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { healthService } from '../services/healthService';
import { useLanguage } from '../hooks/useLanguage';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { 
  ArrowLeft, 
  AlertTriangle, 
  Stethoscope, 
  CheckCircle2, 
  ShieldCheck, 
  BookOpen,
  Share2
} from 'lucide-react';

export const HealthArticle = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const data = await healthService.getArticleById(id);
        setArticle(data);
      } catch (err) {
        setError("Unable to load the requested health article.");
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  if (loading) return <LoadingSpinner message="Loading article guide..." />;
  if (error || !article) return <ErrorMessage message={error || "Article not found."} />;

  const titleDisplay = 
    language === 'kn' && article.title_kn ? article.title_kn :
    language === 'hi' && article.title_hi ? article.title_hi :
    article.title;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      
      {/* Back button */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 font-bold text-emerald-700 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Health Guides</span>
        </button>
      </div>

      <article className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        
        {/* Category Header */}
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 bg-teal-100 text-teal-900 font-black text-xs rounded-xl uppercase">
            {article.category_display || article.category}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            Published {new Date(article.created_at).toLocaleDateString()}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
          {titleDisplay}
        </h1>

        {/* Short Summary Box */}
        <div className="p-5 rounded-2xl bg-teal-50 border border-teal-100 text-teal-950 font-bold text-lg leading-relaxed">
          💡 {article.summary}
        </div>

        {/* Full Content */}
        <div className="prose prose-slate max-w-none text-slate-800 text-base leading-relaxed whitespace-pre-line font-medium">
          {article.content}
        </div>

        {/* Warning Signs Box */}
        {article.warning_signs && (
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 space-y-2">
            <h3 className="text-lg font-black text-red-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span>Warning Signs & Danger Symptoms</span>
            </h3>
            <p className="text-red-800 font-semibold text-base leading-relaxed">
              {article.warning_signs}
            </p>
          </div>
        )}

        {/* When to see doctor */}
        {article.when_to_see_doctor && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2">
            <h3 className="text-lg font-black text-amber-950 flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-amber-700" />
              <span>When to Consult a Doctor or Visit PHC</span>
            </h3>
            <p className="text-amber-900 font-semibold text-base leading-relaxed">
              {article.when_to_see_doctor}
            </p>
          </div>
        )}

        {/* Prevention Tips */}
        {article.prevention_tips && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-2">
            <h3 className="text-lg font-black text-emerald-950 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <span>Prevention & Health Habits</span>
            </h3>
            <p className="text-emerald-900 font-semibold text-base leading-relaxed">
              {article.prevention_tips}
            </p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="pt-6 border-t border-slate-100 text-xs font-bold text-slate-500">
          Disclaimer: This health information is for general educational guidance only and is not a medical diagnosis. Always consult a qualified medical professional for health concerns.
        </div>

      </article>

    </div>
  );
};
