import React, { useState, useEffect } from 'react';
import { symptomService } from '../services/symptomService';
import { useLanguage } from '../hooks/useLanguage';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { History as HistoryIcon, Trash2, Calendar, AlertTriangle, CheckCircle2, Stethoscope } from 'lucide-react';

export const History = () => {
  const { t } = useLanguage();
  const [historyItems, setHistoryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await symptomService.getHistory();
      setHistoryItems(data);
    } catch (err) {
      setError("Unable to load your symptom check history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this health check record?")) return;
    try {
      await symptomService.deleteHistoryItem(id);
      setHistoryItems(historyItems.filter(item => item.id !== id));
    } catch (err) {
      alert("Failed to delete record.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center text-3xl font-bold">
            📜
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900">{t('my_history')}</h1>
            <p className="text-slate-600 font-medium text-base">
              Your saved symptom check guidance history.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        {loading ? (
          <LoadingSpinner message="Loading your health history..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchHistory} />
        ) : historyItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 max-w-lg mx-auto">
            <HistoryIcon className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-xl font-bold text-slate-900">No previous health checks</h3>
            <p className="text-slate-600 font-medium text-sm">
              When you use the Symptom Checker while logged in, your received guidance will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {historyItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-xl text-xs font-black uppercase ${
                      item.risk_level === 'EMERGENCY' ? 'bg-red-100 text-red-800' :
                      item.risk_level === 'DOCTOR_VISIT' ? 'bg-amber-100 text-amber-900' :
                      'bg-emerald-100 text-emerald-900'
                    }`}>
                      {item.risk_level.replace('_', ' ')}
                    </span>

                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {new Date(item.created_at).toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-xs font-bold text-red-600 hover:bg-red-50 p-2 rounded-xl flex items-center gap-1 self-end sm:self-auto cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-black text-slate-900">{item.guidance_title}</h3>
                  <p className="text-slate-700 font-medium text-sm leading-relaxed">{item.guidance_summary}</p>
                </div>

                <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold">
                  <span className="text-slate-500">Symptoms Checked:</span>
                  {item.symptoms_selected.map((sym, idx) => (
                    <span key={idx} className="bg-slate-100 text-slate-800 px-2.5 py-1 rounded-lg">
                      {sym}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
