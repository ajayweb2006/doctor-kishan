import React, { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';
import { facilityService } from '../services/facilityService';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { 
  Users, 
  Building2, 
  ShieldCheck, 
  Stethoscope, 
  BookOpen, 
  CheckCircle2, 
  XCircle,
  Activity,
  AlertTriangle
} from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await adminService.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError("Unable to load admin dashboard metrics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const handleVerifyFacility = async (id, status) => {
    try {
      await facilityService.verifyFacility(id, status);
      alert(`Facility verified status set to ${status}.`);
      fetchDashboardStats();
    } catch (err) {
      alert("Failed to update facility verification status.");
    }
  };

  if (loading) return <LoadingSpinner message="Loading Doctor Kishan Admin Dashboard..." />;
  if (error || !stats) return <ErrorMessage message={error || "Dashboard error"} onRetry={fetchDashboardStats} />;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <section className="bg-purple-900 text-white rounded-3xl p-8 shadow-md flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-2">
            <span>Doctor Kishan Admin Dashboard</span>
            <span className="text-3xl">🛡️</span>
          </h1>
          <p className="text-purple-200 font-medium text-sm mt-1">
            System overview, user management, and facility verification queue.
          </p>
        </div>
      </section>

      {/* Metric Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Total Users</p>
            <h3 className="text-3xl font-black text-slate-900">{stats.total_users}</h3>
            <p className="text-xs font-semibold text-slate-500">{stats.patients_count} Patients • {stats.providers_count} Providers</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Total Facilities</p>
            <h3 className="text-3xl font-black text-slate-900">{stats.total_facilities}</h3>
            <p className="text-xs font-semibold text-emerald-700">{stats.verified_facilities} Verified & Live</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Pending Approvals</p>
            <h3 className="text-3xl font-black text-amber-900">{stats.pending_facilities}</h3>
            <p className="text-xs font-semibold text-amber-700">Needs Verification</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
            <Stethoscope className="w-7 h-7" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Symptom Checks</p>
            <h3 className="text-3xl font-black text-slate-900">{stats.total_symptom_checks}</h3>
            <p className="text-xs font-semibold text-slate-500">Evaluations Served</p>
          </div>
        </div>

      </section>

      {/* Facility Verification Queue Section */}
      <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
        <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-purple-600" />
          <span>Pending Healthcare Facility Verification Queue</span>
        </h2>

        {stats.pending_facilities_list && stats.pending_facilities_list.length === 0 ? (
          <p className="text-slate-500 font-medium py-4">🎉 All facility submissions have been verified!</p>
        ) : (
          <div className="space-y-4">
            {stats.pending_facilities_list?.map((fac) => (
              <div key={fac.id} className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="px-3 py-0.5 bg-amber-200 text-amber-900 font-bold text-xs rounded-lg uppercase">
                    {fac.facility_type_display}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-1">{fac.name}</h3>
                  <p className="text-slate-600 text-sm font-medium">{fac.address}, {fac.district} • Phone: {fac.phone}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleVerifyFacility(fac.id, true)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve & Verify</span>
                  </button>

                  <button
                    onClick={() => handleVerifyFacility(fac.id, false)}
                    className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Users List */}
      <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-4">
        <h2 className="text-xl font-black text-slate-900">Recently Registered Users</h2>
        <div className="divide-y divide-slate-100">
          {stats.recent_users?.map((usr) => (
            <div key={usr.id} className="py-3 flex items-center justify-between text-sm">
              <div>
                <span className="font-bold text-slate-900">{usr.first_name} {usr.last_name}</span>{' '}
                <span className="text-slate-500">({usr.email || usr.username})</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 bg-slate-100 rounded-lg text-xs font-bold uppercase">{usr.role}</span>
                <span className="text-slate-500 text-xs">{usr.district}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
