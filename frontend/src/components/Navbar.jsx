import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { LanguageSelector } from './LanguageSelector';
import { 
  Heart, 
  Stethoscope, 
  Hospital, 
  PhoneCall, 
  BookOpen, 
  User, 
  LogOut, 
  Menu, 
  X,
  PlusCircle,
  ShieldCheck,
  History
} from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Branding */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-bold text-2xl shadow-md group-hover:bg-emerald-700 transition-colors">
              🩺
            </div>
            <div>
              <span className="text-2xl font-black text-slate-900 tracking-tight block leading-tight">
                {t('app_title')}
              </span>
              <span className="text-xs font-medium text-emerald-700 hidden sm:block">
                {t('tagline')}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2">
            <Link
              to="/find-healthcare"
              className={`px-4 py-2.5 rounded-xl font-bold text-base flex items-center gap-2 transition-colors ${
                isActive('/find-healthcare') ? 'bg-emerald-100 text-emerald-900' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Hospital className="w-5 h-5 text-emerald-600" />
              {t('find_hospital')}
            </Link>

            <Link
              to="/symptom-checker"
              className={`px-4 py-2.5 rounded-xl font-bold text-base flex items-center gap-2 transition-colors ${
                isActive('/symptom-checker') ? 'bg-emerald-100 text-emerald-900' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Stethoscope className="w-5 h-5 text-emerald-600" />
              {t('check_symptoms')}
            </Link>

            <Link
              to="/health-information"
              className={`px-4 py-2.5 rounded-xl font-bold text-base flex items-center gap-2 transition-colors ${
                isActive('/health-information') ? 'bg-emerald-100 text-emerald-900' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <BookOpen className="w-5 h-5 text-emerald-600" />
              {t('health_info')}
            </Link>

            {user && (
              <Link
                to="/history"
                className={`px-4 py-2.5 rounded-xl font-bold text-base flex items-center gap-2 transition-colors ${
                  isActive('/history') ? 'bg-emerald-100 text-emerald-900' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <History className="w-5 h-5 text-emerald-600" />
                {t('my_history')}
              </Link>
            )}

            {user && user.role === 'provider' && (
              <Link
                to="/provider"
                className="px-4 py-2.5 rounded-xl font-bold text-base bg-blue-50 text-blue-800 hover:bg-blue-100 flex items-center gap-2"
              >
                <PlusCircle className="w-5 h-5 text-blue-600" />
                {t('provider_portal')}
              </Link>
            )}

            {user && (user.role === 'admin' || user.is_staff) && (
              <Link
                to="/admin-dashboard"
                className="px-4 py-2.5 rounded-xl font-bold text-base bg-purple-50 text-purple-800 hover:bg-purple-100 flex items-center gap-2"
              >
                <ShieldCheck className="w-5 h-5 text-purple-600" />
                {t('admin_dashboard')}
              </Link>
            )}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-3">
            {/* Prominent Emergency Button */}
            <Link
              to="/emergency"
              className="touch-target px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-base rounded-2xl shadow-md flex items-center gap-2 animate-pulse active:scale-95 transition-transform"
            >
              <PhoneCall className="w-5 h-5" />
              <span className="hidden sm:inline">{t('emergency')}</span>
            </Link>

            {/* Language Switcher */}
            <LanguageSelector className="hidden md:flex" />

            {/* Auth Button */}
            {user ? (
              <div className="hidden lg:flex items-center gap-2 ml-2">
                <Link
                  to="/profile"
                  className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center gap-2 font-bold text-sm text-slate-800"
                >
                  <User className="w-4 h-4 text-slate-600" />
                  {user.first_name || user.username}
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  title={t('logout')}
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-2 ml-2">
                <Link
                  to="/login"
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-800 hover:bg-slate-100 text-base"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-base shadow-sm"
                >
                  {t('register')}
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="pb-2 border-b border-slate-100 flex justify-between items-center">
            <LanguageSelector />
            {user && (
              <span className="text-sm font-bold text-slate-700">
                {t('hello')}, {user.first_name || user.username}
              </span>
            )}
          </div>

          <Link
            to="/find-healthcare"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl font-bold text-slate-800 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-800"
          >
            <Hospital className="w-6 h-6 text-emerald-600" />
            {t('find_hospital')}
          </Link>

          <Link
            to="/symptom-checker"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl font-bold text-slate-800 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-800"
          >
            <Stethoscope className="w-6 h-6 text-emerald-600" />
            {t('check_symptoms')}
          </Link>

          <Link
            to="/health-information"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-xl font-bold text-slate-800 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-800"
          >
            <BookOpen className="w-6 h-6 text-emerald-600" />
            {t('health_info')}
          </Link>

          {user && (
            <Link
              to="/history"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 rounded-xl font-bold text-slate-800 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-800"
            >
              <History className="w-6 h-6 text-emerald-600" />
              {t('my_history')}
            </Link>
          )}

          {user && user.role === 'provider' && (
            <Link
              to="/provider"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 rounded-xl font-bold text-blue-900 bg-blue-50"
            >
              <PlusCircle className="w-6 h-6 text-blue-600" />
              {t('provider_portal')}
            </Link>
          )}

          {user && (user.role === 'admin' || user.is_staff) && (
            <Link
              to="/admin-dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 rounded-xl font-bold text-purple-900 bg-purple-50"
            >
              <ShieldCheck className="w-6 h-6 text-purple-600" />
              {t('admin_dashboard')}
            </Link>
          )}

          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 bg-slate-100 font-bold rounded-xl text-slate-800"
                >
                  {t('profile')}
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-3 bg-red-50 text-red-700 font-bold rounded-xl cursor-pointer"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-3 border border-slate-300 font-bold rounded-xl text-slate-800"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-sm"
                >
                  {t('register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
