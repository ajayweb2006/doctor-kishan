import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { facilityService } from '../services/facilityService';
import { useGeolocation } from '../hooks/useGeolocation';
import { useLanguage } from '../hooks/useLanguage';
import { FacilityCard } from '../components/FacilityCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { Input } from '../components/Input';
import { Modal } from '../components/Modal';
import { 
  Search, 
  MapPin, 
  Building2, 
  Navigation, 
  Hospital, 
  Phone, 
  Clock, 
  ShieldCheck, 
  X,
  Stethoscope,
  Pill,
  RotateCcw
} from 'lucide-react';

export const FindHealthcare = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const typeFromUrl = searchParams.get('type') || 'all';
  const { t } = useLanguage();

  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState(typeFromUrl);
  const [selectedFacility, setSelectedFacility] = useState(null);

  const { location, loading: geoLoading, error: geoError, getCurrentLocation } = useGeolocation();

  // Sync selectedType state with URL query parameter changes
  useEffect(() => {
    const urlType = searchParams.get('type') || 'all';
    setSelectedType(urlType);
  }, [searchParams]);

  const fetchFacilities = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (searchQuery.trim()) params.search = searchQuery.trim();
      if (selectedType && selectedType !== 'all') params.type = selectedType;
      if (location) {
        params.lat = location.latitude;
        params.lng = location.longitude;
      }
      const data = await facilityService.getFacilities(params);
      setFacilities(data);
    } catch (err) {
      setError("Unable to fetch healthcare facilities. Please check network connection.");
    } fontally: {
      setLoading(false);
    }
  }, [selectedType, searchQuery, location]);

  useEffect(() => {
    fetchFacilities();
  }, [selectedType, location]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchFacilities();
  };

  const handleTypeSelect = (typeValue) => {
    setSelectedType(typeValue);
    setSearchParams(typeValue === 'all' ? {} : { type: typeValue });
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSelectedType('all');
    setSearchParams({});
  };

  const facilityTypes = [
    { value: 'all', label: t('all_facilities'), icon: Building2 },
    { value: 'hospital', label: '🏥 Hospitals & PHCs', icon: Hospital },
    { value: 'pharmacy', label: '💊 Pharmacies & Generic', icon: Pill },
    { value: 'clinic', label: '🩺 Clinics', icon: Stethoscope },
    { value: 'diagnostic', label: '🔬 Diagnostic Labs', icon: Building2 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Search Header Banner */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <span>Find Nearby Healthcare</span>
              <span className="text-3xl">🏥</span>
            </h1>
            <p className="text-slate-600 font-medium text-base mt-1">
              Search hospitals, Primary Health Centres (PHC), clinics, and pharmacies.
            </p>
          </div>

          {/* Geolocation Button */}
          <button
            onClick={getCurrentLocation}
            disabled={geoLoading}
            className="touch-target px-5 py-3 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold rounded-2xl text-sm flex items-center gap-2 cursor-pointer shadow-xs active:scale-95 transition-transform shrink-0"
          >
            <Navigation className={`w-5 h-5 text-emerald-700 ${geoLoading ? 'animate-spin' : ''}`} />
            <span>{geoLoading ? "Detecting location..." : t('use_my_location')}</span>
          </button>
        </div>

        {location && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-emerald-900 text-xs font-bold flex items-center gap-2">
            <span>📍 Location detected ({location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}). Sorting by nearest distance.</span>
          </div>
        )}

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Input
              type="text"
              placeholder={t('search_location_placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={Search}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <button
            type="submit"
            className="touch-target px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl text-base shadow-sm cursor-pointer active:scale-95 transition-transform"
          >
            Search
          </button>
        </form>

        {/* Type Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {facilityTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => handleTypeSelect(type.value)}
              className={`px-4 py-2.5 rounded-2xl font-bold text-sm whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                selectedType === type.value
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <span>{type.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Facilities List Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900">
            {selectedType === 'all' ? 'All Verified Healthcare Facilities' : `Found ${facilities.length} ${selectedType} facility option(s)`}
          </h2>

          {(selectedType !== 'all' || searchQuery) && (
            <button
              onClick={handleClearSearch}
              className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {loading ? (
          <LoadingSpinner message="Searching verified healthcare facilities..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchFacilities} />
        ) : facilities.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 max-w-lg mx-auto shadow-sm">
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto text-3xl">
              🏥
            </div>
            <h3 className="text-xl font-bold text-slate-900">No healthcare facilities match your filter</h3>
            <p className="text-slate-600 font-medium text-sm">
              Try searching by your village name, district (e.g. Mandya, Hassan, Mysuru), or click "Show All Facilities".
            </p>
            <button
              onClick={handleClearSearch}
              className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-2xl text-sm"
            >
              Show All Healthcare Centers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((fac) => (
              <FacilityCard
                key={fac.id}
                facility={fac}
                onViewDetails={() => setSelectedFacility(fac)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Detail Modal if clicked */}
      <Modal
        isOpen={!!selectedFacility}
        onClose={() => setSelectedFacility(null)}
        title={selectedFacility?.name}
      >
        {selectedFacility && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 bg-emerald-100 text-emerald-900 rounded-xl font-bold text-xs uppercase">
                {selectedFacility.facility_type_display}
              </span>
              {selectedFacility.verified && (
                <span className="px-3 py-1 bg-blue-50 text-blue-800 rounded-xl font-bold text-xs flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>Verified Facility</span>
                </span>
              )}
            </div>

            <p className="text-slate-700 text-base font-medium leading-relaxed">
              {selectedFacility.description || "Government verified rural healthcare facility."}
            </p>

            <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100 text-slate-800 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Address: <strong>{selectedFacility.address}, {selectedFacility.district} - {selectedFacility.pincode}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-slate-500 shrink-0" />
                <span>Operating Hours: <strong>{selectedFacility.opening_time} to {selectedFacility.closing_time}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Phone: <strong>{selectedFacility.phone}</strong> {selectedFacility.emergency_phone && `(Emergency: ${selectedFacility.emergency_phone})`}</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-2">Available Services</h4>
              <p className="text-slate-700 text-sm font-medium bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
                {selectedFacility.services}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
              <a
                href={`tel:${selectedFacility.phone}`}
                className="py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                <span>Call Now</span>
              </a>
              <button
                onClick={() => {
                  window.open(`https://maps.google.com/?q=${selectedFacility.latitude},${selectedFacility.longitude}`, '_blank');
                }}
                className="py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-2xl text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-5 h-5 text-blue-400" />
                <span>Get Directions</span>
              </button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};
