import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AdminProtectedRoute } from './components/AdminProtectedRoute';
import { AdminLayout } from './layouts/AdminLayout';

import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { EnquiryManagement } from './pages/EnquiryManagement';
import { ClientManagement } from './pages/ClientManagement';
import { AppointmentManagement } from './pages/AppointmentManagement';
import { ServiceManagement } from './pages/ServiceManagement';
import { Analytics } from './pages/Analytics';
import { Settings } from './pages/Settings';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Admin Route */}
          <Route path="/login" element={<AdminLogin />} />

          {/* Protected Admin Routes */}
          <Route
            element={
              <AdminProtectedRoute>
                <AdminLayout />
              </AdminProtectedRoute>
            }
          >
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/enquiries" element={<EnquiryManagement />} />
            <Route path="/clients" element={<ClientManagement />} />
            <Route path="/appointments" element={<AppointmentManagement />} />
            <Route path="/services" element={<ServiceManagement />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* Catch-all Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
