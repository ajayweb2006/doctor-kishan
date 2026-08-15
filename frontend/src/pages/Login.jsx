import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { ErrorMessage } from '../components/ErrorMessage';
import { User, Lock, LogIn, Sparkles } from 'lucide-react';

export const Login = () => {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const user = await login(usernameOrEmail, password);
      if (user.role === 'provider') {
        navigate('/provider');
      } else if (user.role === 'admin' || user.is_staff) {
        navigate('/admin-dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid username/email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-3xl font-bold mx-auto shadow-md">
            🩺
          </div>
          <h2 className="text-3xl font-black text-slate-900">{t('login')} to Doctor Kishan</h2>
          <p className="text-slate-600 font-medium text-sm">
            Enter your mobile number, email, or username to sign in.
          </p>
        </div>

        {error && <ErrorMessage message={error} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Mobile Number / Email / Username"
            type="text"
            placeholder="e.g. 9845012345 or patient@dokishan.com"
            value={usernameOrEmail}
            onChange={(e) => setUsernameOrEmail(e.target.value)}
            icon={User}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={Lock}
            required
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={loading}
            icon={LogIn}
          >
            {loading ? "Signing in..." : t('login')}
          </Button>
        </form>

        {/* Demo Accounts Quick Login Buttons (Awesome for Hackathon / Evaluation!) */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <p className="text-xs font-bold text-slate-500 text-center uppercase tracking-wider">
            Quick Demo Login Accounts
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                setUsernameOrEmail("patient@dokishan.com");
                setPassword("Patient@123456");
              }}
              className="px-2 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold rounded-xl text-xs border border-emerald-200 cursor-pointer"
            >
              👤 Patient
            </button>

            <button
              onClick={() => {
                setUsernameOrEmail("provider@dokishan.com");
                setPassword("Provider@123456");
              }}
              className="px-2 py-2 bg-blue-50 hover:bg-blue-100 text-blue-900 font-bold rounded-xl text-xs border border-blue-200 cursor-pointer"
            >
              🏥 Provider
            </button>

            <button
              onClick={() => {
                setUsernameOrEmail("admin@dokishan.com");
                setPassword("Admin@123456");
              }}
              className="px-2 py-2 bg-purple-50 hover:bg-purple-100 text-purple-900 font-bold rounded-xl text-xs border border-purple-200 cursor-pointer"
            >
              🛡️ Admin
            </button>
          </div>
        </div>

        <div className="pt-2 text-center text-sm font-medium text-slate-600">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-emerald-700 hover:underline">
            {t('register')} here
          </Link>
        </div>

      </div>
    </div>
  );
};
