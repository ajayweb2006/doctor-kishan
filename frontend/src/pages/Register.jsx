import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Button } from '../components/Button';
import { ErrorMessage } from '../components/ErrorMessage';
import { User, Mail, Lock, Phone, MapPin, Building, UserCheck } from 'lucide-react';

export const Register = () => {
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    confirm_password: '',
    role: 'patient',
    mobile_number: '',
    village_town: '',
    district: 'Mandya',
    state: 'Karnataka',
    preferred_language: 'en'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (formData.password !== formData.confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // Set username to mobile_number or email if username not typed
      const submitData = {
        ...formData,
        username: formData.username || formData.mobile_number || formData.email
      };
      await register(submitData);
      alert("Registration successful! Please login with your details.");
      navigate('/login');
    } catch (err) {
      const errRes = err.response?.data;
      if (typeof errRes === 'object') {
        const firstKey = Object.keys(errRes)[0];
        setError(`${firstKey}: ${Array.isArray(errRes[firstKey]) ? errRes[firstKey][0] : errRes[firstKey]}`);
      } else {
        setError("Registration failed. Please check your inputs.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-6">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-slate-900">{t('register')} to Doctor Kishan</h2>
          <p className="text-slate-600 font-medium text-sm">
            Create an account to save health check history and access nearby healthcare.
          </p>
        </div>

        {error && <ErrorMessage message={error} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <Select
            label="I am joining as:"
            name="role"
            value={formData.role}
            onChange={handleChange}
            icon={UserCheck}
            options={[
              { value: 'patient', label: '🌾 Rural Citizen / Patient' },
              { value: 'provider', label: '🏥 Healthcare Provider (Hospital/Clinic/Pharmacy Owner)' },
            ]}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="First Name"
              name="first_name"
              placeholder="e.g. Ramesh"
              value={formData.first_name}
              onChange={handleChange}
              icon={User}
              required
            />
            <Input
              label="Last Name"
              name="last_name"
              placeholder="e.g. Gowda"
              value={formData.last_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Mobile Number"
              name="mobile_number"
              placeholder="e.g. 9845012345"
              value={formData.mobile_number}
              onChange={handleChange}
              icon={Phone}
              required
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="e.g. ramesh@gmail.com"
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
              placeholder="e.g. Koppa Village"
              value={formData.village_town}
              onChange={handleChange}
              icon={Building}
              required
            />
            <Input
              label="District"
              name="district"
              placeholder="e.g. Mandya / Hassan"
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="Min 6 characters"
              value={formData.password}
              onChange={handleChange}
              icon={Lock}
              required
            />
            <Input
              label="Confirm Password"
              name="confirm_password"
              type="password"
              placeholder="Repeat password"
              value={formData.confirm_password}
              onChange={handleChange}
              icon={Lock}
              required
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Complete Registration"}
          </Button>
        </form>

        <div className="pt-2 text-center text-sm font-medium text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-emerald-700 hover:underline">
            {t('login')} here
          </Link>
        </div>

      </div>
    </div>
  );
};
