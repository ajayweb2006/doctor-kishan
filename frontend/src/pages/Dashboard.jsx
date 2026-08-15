import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { facilityService } from '../services/facilityService';
import { symptomService } from '../services/symptomService';
import { FacilityCard } from '../components/FacilityCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { 
  Hospital, 
  Stethoscope, 
  PhoneCall, 
  BookOpen, 
  History, 
  MapPin, 
  ChevronRight,
  AlertCircle,
  Bell
} from 'lucide-react';

export const Dashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [facilities, setFacilities] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const facRes = await facilityService.getFacilities({ district: user?.district || 'Mandya' });
        setFacilities(facRes.slice(0, 3));

        const histRes = await symptomService.getHistory();
        setHistory(histRes.slice(0, 2));
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  return (
    <div className="space-y-8">
      
      {/* User Greeting Banner */}
      <section className="bg-emerald-600 text-white rounded-3xl p-8 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-black">
            {t('hello')}, {user?.first_name || user?.username || 'Citizen'} 👋
          </h1>
          <p className="text-emerald-100 font-medium text-base flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-200" />
            <span>Village: <strong>{user?.village_town || 'Local Village'}</strong> • District: <strong>{user?.district || 'Mandya'}</strong></span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/emergency"
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-base rounded-2xl shadow-md flex items-center gap-2 animate-pulse"
          >
            <PhoneCall className="w-5 h-5" />
            <span>{t('emergency')}</span>
          </Link>
        </div>
      </section>

      {/* Important Health Alert Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center gap-3 text-blue-900 font-medium text-sm">
        <Bell className="w-6 h-6 text-blue-600 shrink-0" />
        <span>
          <strong>Monsoon Health Alert:</strong> Primary Health Centres in {user?.district || 'your district'} are offering free fever testing and ORS packets.
        </span>
      </div>

      {/* Large Quick Action Cards */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Primary Healthcare Tools</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <Link
            to="/find-healthcare"
            className="bg-white rounded-3xl border-2 border-emerald-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-3xl font-bold">
                🏥
              </div>
              <ChevronRight className="w-6 h-6 text-emerald-600 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-700">{t('find_hospital')}</h3>
              <p className="text-slate-600 text-sm font-medium mt-1">Search nearby hospitals, PHCs, pharmacies with call numbers.</p>
            </div>
          </Link>

          <Link
            to="/symptom-checker"
            className="bg-white rounded-3xl border-2 border-purple-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center text-3xl font-bold">
                🩺
              </div>
              <ChevronRight className="w-6 h-6 text-purple-600 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-purple-700">{t('check_symptoms')}</h3>
              <p className="text-slate-600 text-sm font-medium mt-1">Select symptoms with big buttons & receive rule-based advice.</p>
            </div>
          </Link>

          <Link
            to="/emergency"
            className="bg-white rounded-3xl border-2 border-red-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center text-3xl font-bold animate-pulse">
                🚨
              </div>
              <ChevronRight className="w-6 h-6 text-red-600 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="text-xl font-black text-red-600 group-hover:text-red-700">{t('emergency')}</h3>
              <p className="text-slate-600 text-sm font-medium mt-1">108 Ambulance, 104 Helpline, and emergency warnings checklist.</p>
            </div>
          </Link>

          <Link
            to="/health-information"
            className="bg-white rounded-3xl border-2 border-teal-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center text-3xl font-bold">
                📖
              </div>
              <ChevronRight className="w-6 h-6 text-teal-600 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-teal-700">{t('health_info')}</h3>
              <p className="text-slate-600 text-sm font-medium mt-1">Maternal care, child health, fever remedies, and hygiene tips.</p>
            </div>
          </Link>

          <Link
            to="/history"
            className="bg-white rounded-3xl border-2 border-amber-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4 group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center text-3xl font-bold">
                📜
              </div>
              <ChevronRight className="w-6 h-6 text-amber-700 group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-amber-800">{t('my_history')}</h3>
              <p className="text-slate-600 text-sm font-medium mt-1">Review your past symptom checks and received health guidance.</p>
            </div>
          </Link>

        </div>
      </section>

      {/* Nearby Healthcare Facilities Preview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black text-slate-900">
            Healthcare Facilities near {user?.district || 'Mandya'}
          </h2>
          <Link to="/find-healthcare" className="text-emerald-700 font-extrabold text-sm hover:underline">
            View All Facilities →
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner message="Fetching nearby facilities..." />
        ) : facilities.length === 0 ? (
          <p className="text-slate-500 font-medium">No healthcare facilities found for this district.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.map((fac) => (
              <FacilityCard key={fac.id} facility={fac} />
            ))}
          </div>
        )}
      </section>

      {/* Recent Symptom Check History Summary */}
      {history.length > 0 && (
        <section className="space-y-4 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <History className="w-6 h-6 text-emerald-600" />
              <span>Recent Symptom Guidance History</span>
            </h2>
            <Link to="/history" className="text-emerald-700 font-extrabold text-sm hover:underline">
              View Full History →
            </Link>
          </div>

          <div className="space-y-3">
            {history.map((item) => (
              <div key={item.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-black uppercase ${
                    item.risk_level === 'EMERGENCY' ? 'bg-red-100 text-red-800' :
                    item.risk_level === 'DOCTOR_VISIT' ? 'bg-amber-100 text-amber-900' :
                    'bg-emerald-100 text-emerald-900'
                  }`}>
                    {item.risk_level}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-1">{item.guidance_title}</h4>
                  <p className="text-xs font-medium text-slate-500">
                    Checked on {new Date(item.created_at).toLocaleDateString()} • Symptoms: {item.symptoms_selected.join(', ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
};
