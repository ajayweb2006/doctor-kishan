import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { MainLayout } from './layouts/MainLayout';
import { ProtectedRoute } from './components/ProtectedRoute';

import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { FindHealthcare } from './pages/FindHealthcare';
import { SymptomChecker } from './pages/SymptomChecker';
import { SymptomResult } from './pages/SymptomResult';
import { HealthInformation } from './pages/HealthInformation';
import { HealthArticle } from './pages/HealthArticle';
import { Emergency } from './pages/Emergency';
import { History } from './pages/History';
import { Profile } from './pages/Profile';
import { ProviderDashboard } from './pages/ProviderDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { About } from './pages/About';
import { Privacy } from './pages/Privacy';
import { Disclaimer } from './pages/Disclaimer';

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <MainLayout>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/find-healthcare" element={<FindHealthcare />} />
              <Route path="/symptom-checker" element={<SymptomChecker />} />
              <Route path="/symptom-result" element={<SymptomResult />} />
              <Route path="/health-information" element={<HealthInformation />} />
              <Route path="/health-information/:id" element={<HealthArticle />} />
              <Route path="/emergency" element={<Emergency />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/disclaimer" element={<Disclaimer />} />

              {/* Protected User Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/history"
                element={
                  <ProtectedRoute>
                    <History />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              {/* Protected Provider Route */}
              <Route
                path="/provider"
                element={
                  <ProtectedRoute allowedRoles={['provider', 'admin']}>
                    <ProviderDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Protected Admin Route */}
              <Route
                path="/admin-dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </MainLayout>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}
