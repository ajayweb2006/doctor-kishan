import React, { useState, useEffect } from 'react';
import { facilityService } from '../services/facilityService';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { 
  Building2, 
  PlusCircle, 
  ShieldCheck, 
  Clock, 
  Phone, 
  MapPin, 
  Edit, 
  Trash2,
  AlertCircle
} from 'lucide-react';

export const ProviderDashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();

  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: '',
    facility_type: 'hospital',
    description: '',
    address: '',
    village: '',
    town: '',
    district: user?.district || 'Mandya',
    state: 'Karnataka',
    pincode: '571401',
    latitude: 12.5234,
    longitude: 76.8967,
    phone: '',
    emergency_phone: '',
    opening_time: '08:00 AM',
    closing_time: '08:00 PM',
    emergency_available: true,
    services: '24x7 Emergency, Doctor Consultation, Lab Testing'
  });

  const fetchProviderFacilities = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await facilityService.getProviderFacilities();
      setFacilities(data);
    } catch (err) {
      setError("Unable to load your healthcare facility listings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProviderFacilities();
  }, []);

  const handleFormChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSaveFacility = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await facilityService.updateProviderFacility(editingId, form);
        alert("Facility profile updated successfully!");
      } else {
        await facilityService.createProviderFacility(form);
        alert("Facility submitted successfully! It will be listed after Admin verification.");
      }
      setModalOpen(false);
      fetchProviderFacilities();
    } catch (err) {
      alert("Failed to save facility details. Please check inputs.");
    }
  };

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      name: '',
      facility_type: 'hospital',
      description: '',
      address: '',
      village: '',
      town: '',
      district: user?.district || 'Mandya',
      state: 'Karnataka',
      pincode: '571401',
      latitude: 12.5234,
      longitude: 76.8967,
      phone: '',
      emergency_phone: '',
      opening_time: '08:00 AM',
      closing_time: '08:00 PM',
      emergency_available: true,
      services: 'Doctor OPD, Emergency, Lab Tests'
    });
    setModalOpen(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <section className="bg-blue-900 text-white rounded-3xl p-8 shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-2">
            <span>Healthcare Provider Portal</span>
            <span className="text-3xl">🏥</span>
          </h1>
          <p className="text-blue-200 font-medium text-base mt-1">
            Manage your hospital, clinic, or pharmacy listing for rural citizens.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="touch-target px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-2xl shadow-md flex items-center gap-2 cursor-pointer active:scale-95 transition-transform"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Add New Healthcare Facility</span>
        </button>
      </section>

      {/* Facilities List */}
      <section className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Your Listed Healthcare Facilities</h2>

        {loading ? (
          <LoadingSpinner message="Loading facility listings..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchProviderFacilities} />
        ) : facilities.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4 max-w-lg mx-auto">
            <Building2 className="w-14 h-14 text-slate-300 mx-auto" />
            <h3 className="text-xl font-bold text-slate-900">No Facilities Added Yet</h3>
            <p className="text-slate-600 font-medium text-sm">
              Click the button above to list your hospital, clinic, pharmacy, or diagnostic lab on Doctor Kishan.
            </p>
            <button
              onClick={openCreateModal}
              className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl text-sm"
            >
              + Create Facility Listing
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facilities.map((fac) => (
              <div key={fac.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-3 py-1 bg-slate-100 font-bold text-xs rounded-xl uppercase">
                      {fac.facility_type_display || fac.facility_type}
                    </span>

                    {fac.verified ? (
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-900 font-bold text-xs rounded-xl flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-700" />
                        <span>Verified & Live</span>
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-amber-100 text-amber-900 font-bold text-xs rounded-xl flex items-center gap-1">
                        <AlertCircle className="w-4 h-4 text-amber-700" />
                        <span>Pending Admin Verification</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-black text-slate-900">{fac.name}</h3>
                  <p className="text-slate-600 text-sm font-medium mt-1">{fac.address}, {fac.district}</p>
                  
                  <div className="mt-3 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-600 space-y-1">
                    <p>📞 Phone: {fac.phone}</p>
                    <p>⏰ Hours: {fac.opening_time} - {fac.closing_time}</p>
                    <p>🏥 Services: {fac.services}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex gap-2">
                  <button
                    onClick={() => {
                      setEditingId(fac.id);
                      setForm({
                        name: fac.name,
                        facility_type: fac.facility_type,
                        description: fac.description || '',
                        address: fac.address,
                        village: fac.village || '',
                        town: fac.town || '',
                        district: fac.district,
                        state: fac.state,
                        pincode: fac.pincode,
                        latitude: fac.latitude || 12.5234,
                        longitude: fac.longitude || 76.8967,
                        phone: fac.phone,
                        emergency_phone: fac.emergency_phone || '',
                        opening_time: fac.opening_time,
                        closing_time: fac.closing_time,
                        emergency_available: fac.emergency_available,
                        services: fac.services
                      });
                      setModalOpen(true);
                    }}
                    className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 font-bold text-xs text-slate-800 rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Edit className="w-4 h-4" />
                    <span>Edit Details</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modal for Creating/Editing Facility */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Facility Details" : "Create New Healthcare Facility Profile"}
      >
        <form onSubmit={handleSaveFacility} className="space-y-4">
          <Input
            label="Facility Name"
            name="name"
            placeholder="e.g. Sanjeevini Clinic & Emergency"
            value={form.name}
            onChange={handleFormChange}
            required
          />

          <Select
            label="Facility Type"
            name="facility_type"
            value={form.facility_type}
            onChange={handleFormChange}
            options={[
              { value: 'hospital', label: 'Hospital' },
              { value: 'clinic', label: 'Clinic' },
              { value: 'pharmacy', label: 'Pharmacy / Medical Store' },
              { value: 'diagnostic', label: 'Diagnostic Lab' },
              { value: 'govt_health_center', label: 'Government Health Center (PHC/CHC)' },
              { value: 'emergency_center', label: 'Emergency Center' },
            ]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Phone Number"
              name="phone"
              placeholder="e.g. 08232-224025"
              value={form.phone}
              onChange={handleFormChange}
              required
            />
            <Input
              label="Emergency Hotline (Optional)"
              name="emergency_phone"
              placeholder="e.g. 9845012345"
              value={form.emergency_phone}
              onChange={handleFormChange}
            />
          </div>

          <Input
            label="Full Street Address"
            name="address"
            placeholder="e.g. M.G. Road, Near Bus Stand"
            value={form.address}
            onChange={handleFormChange}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input
              label="Village/Town"
              name="town"
              placeholder="e.g. Koppa"
              value={form.town}
              onChange={handleFormChange}
              required
            />
            <Input
              label="District"
              name="district"
              placeholder="e.g. Mandya"
              value={form.district}
              onChange={handleFormChange}
              required
            />
            <Input
              label="Pincode"
              name="pincode"
              placeholder="e.g. 571401"
              value={form.pincode}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Opening Time"
              name="opening_time"
              value={form.opening_time}
              onChange={handleFormChange}
            />
            <Input
              label="Closing Time"
              name="closing_time"
              value={form.closing_time}
              onChange={handleFormChange}
            />
          </div>

          <Input
            label="Provided Services List"
            name="services"
            placeholder="e.g. Doctor OPD, Vaccination, Free Medicines, Blood Test"
            value={form.services}
            onChange={handleFormChange}
            required
          />

          <div className="pt-2">
            <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-2xl cursor-pointer">
              <input
                type="checkbox"
                name="emergency_available"
                checked={form.emergency_available}
                onChange={handleFormChange}
                className="w-5 h-5 text-blue-600 rounded-lg cursor-pointer"
              />
              <span className="font-bold text-slate-800 text-sm">
                24x7 Emergency Services Available at this Facility
              </span>
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2.5 border border-slate-300 font-bold rounded-xl text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm"
            >
              Save & Submit Facility Profile
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};
