import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { authService } from '../services/authService';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { ErrorMessage } from '../components/ErrorMessage';
import { User, Phone, Mail, Building, MapPin, Save, ShieldCheck } from 'lucide-react';

export const Profile = () => {
  const { user, updateUserProfile } = useAuth();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    mobile_number: user?.mobile_number || '',
    village_town: user?.village_town || '',
    district: user?.district || '',
    state: user?.state || 'Karnataka',
    preferred_language: user?.preferred_language || 'en'
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const updated = await authService.updateProfile(formData);
      updateUserProfile(updated);
      setSuccessMsg("Profile updated successfully!");
    } catch (err) {
      setError("Failed to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6 animate-fade-in space-y-6">
      
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        
        <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-3xl font-bold">
            👤
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900">{t('profile')}</h1>
            <p className="text-slate-600 font-medium text-sm">
              Role: <strong className="uppercase text-emerald-700">{user?.role}</strong> • Joined {user?.date_joined ? new Date(user.date_joined).toLocaleDateString() : 'Recently'}
            </p>
          </div>
        </div>

        {successMsg && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl text-sm font-bold flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {error && <ErrorMessage message={error} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="First Name"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              icon={User}
              required
            />
            <Input
              label="Last Name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Mobile Number"
              name="mobile_number"
              value={formData.mobile_number}
              onChange={handleChange}
              icon={Phone}
              required
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              icon={Mail}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Village / Town"
              name="village_town"
              value={formData.village_town}
              onChange={handleChange}
              icon={Building}
              required
            />
            <Input
              label="District"
              name="district"
              value={formData.district}
              onChange={handleChange}
              icon={MapPin}
              required
            />
          </div>

          <Select
            label="Preferred Language:"
            name="preferred_language"
            value={formData.preferred_language}
            onChange={handleChange}
            options={[
              { value: 'en', label: 'English' },
              { value: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
              { value: 'hi', label: 'हिंदी (Hindi)' },
            ]}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={loading}
            icon={Save}
          >
            {loading ? "Saving Changes..." : "Save Profile Details"}
          </Button>
        </form>

      </div>
    </div>
  );
};
