import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  Navigation, 
  ChevronRight,
  ShieldCheck,
  Stethoscope
} from 'lucide-react';

export const FacilityCard = ({ facility, onViewDetails }) => {
  const { t } = useLanguage();

  const handleDirections = (e) => {
    e.stopPropagation();
    if (facility.latitude && facility.longitude) {
      window.open(`https://maps.google.com/?q=${facility.latitude},${facility.longitude}`, '_blank');
    } else {
      const query = encodeURIComponent(`${facility.name}, ${facility.address}, ${facility.district}`);
      window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
    }
  };

  const handleCall = (e) => {
    e.stopPropagation();
    const phoneNum = facility.phone || facility.emergency_phone;
    if (phoneNum) {
      window.location.href = `tel:${phoneNum}`;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between">
      <div>
        {/* Header Badge Row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-emerald-700" />
            {facility.facility_type_display || facility.facility_type}
          </span>

          {facility.verified && (
            <span className="px-3 py-1 bg-blue-50 text-blue-800 border border-blue-200 rounded-xl font-bold text-xs flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>{t('verified')}</span>
            </span>
          )}
        </div>

        {/* Facility Name */}
        <h3 className="text-xl font-black text-slate-900 leading-snug mb-2">
          {facility.name}
        </h3>

        {/* Location & Distance */}
        <div className="space-y-2 text-slate-600 text-sm font-medium">
          <div className="flex items-start gap-2">
            <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              {facility.village ? `${facility.village}, ` : ''}
              {facility.town ? `${facility.town}, ` : ''}
              <strong className="text-slate-900">{facility.district}</strong> - {facility.pincode}
            </span>
          </div>

          <div className="flex items-center gap-2 text-slate-500">
            <Clock className="w-4 h-4 text-slate-400" />
            <span>Hours: {facility.opening_time} - {facility.closing_time}</span>
          </div>

          {facility.distance_km !== null && facility.distance_km !== undefined && (
            <div className="inline-block px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-lg text-xs font-bold mt-1">
              📍 Approx. {facility.distance_km} km away from you
            </div>
          )}
        </div>

        {/* Services summary */}
        {facility.services && (
          <div className="mt-4 pt-3 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Services</p>
            <p className="text-sm font-medium text-slate-700 line-clamp-2">{facility.services}</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2">
        <button
          onClick={handleCall}
          className="touch-target px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-sm flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4" />
          <span>{t('call_now')}</span>
        </button>

        <button
          onClick={handleDirections}
          className="touch-target px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-2xl text-sm flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95 transition-transform"
        >
          <Navigation className="w-4 h-4 text-blue-400" />
          <span>{t('get_directions')}</span>
        </button>
      </div>
    </div>
  );
};
