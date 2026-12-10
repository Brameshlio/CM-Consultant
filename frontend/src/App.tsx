import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PublicLayout } from './layouts/PublicLayout';
import { ClientLayout } from './layouts/ClientLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { ClientProtectedRoute, AdminProtectedRoute } from './components/ProtectedRoutes';

// Public Pages
import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { Services } from './pages/public/Services';
import { Contact } from './pages/public/Contact';

// Auth Pages
import { ClientLogin } from './pages/auth/ClientLogin';
import { ClientRegister } from './pages/auth/ClientRegister';
import { ConsultancyLogin } from './pages/auth/ConsultancyLogin';

// Client Pages
import { ClientDashboard } from './pages/client/ClientDashboard';
import { ConsultationBooking } from './pages/client/ConsultationBooking';
import { ClientEnquiries } from './pages/client/ClientEnquiries';
import { ClientAppointments } from './pages/client/ClientAppointments';
import { ClientProfile } from './pages/client/ClientProfile';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { EnquiryManagement } from './pages/admin/EnquiryManagement';
import { ClientManagement } from './pages/admin/ClientManagement';
import { AppointmentManagement } from './pages/admin/AppointmentManagement';
import { ServiceManagement } from './pages/admin/ServiceManagement';
import { Analytics } from './pages/admin/Analytics';
import { SettingsPage } from './pages/admin/Settings';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<ClientLogin />} />
            <Route path="/register" element={<ClientRegister />} />
          </Route>

          {/* Standalone Consultancy Login */}
          <Route path="/consultancy/login" element={<ConsultancyLogin />} />

          {/* Protected Client Routes */}
          <Route element={<ClientProtectedRoute />}>
            <Route element={<ClientLayout />}>
              <Route path="/dashboard" element={<ClientDashboard />} />
              <Route path="/book-consultation" element={<ConsultationBooking />} />
              <Route path="/my-enquiries" element={<ClientEnquiries />} />
              <Route path="/my-appointments" element={<ClientAppointments />} />
              <Route path="/profile" element={<ClientProfile />} />
            </Route>
          </Route>

          {/* Protected Consultancy Admin Routes */}
          <Route element={<AdminProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/consultancy/dashboard" element={<AdminDashboard />} />
              <Route path="/consultancy/enquiries" element={<EnquiryManagement />} />
              <Route path="/consultancy/clients" element={<ClientManagement />} />
              <Route path="/consultancy/appointments" element={<AppointmentManagement />} />
              <Route path="/consultancy/services" element={<ServiceManagement />} />
              <Route path="/consultancy/analytics" element={<Analytics />} />
              <Route path="/consultancy/settings" element={<SettingsPage />} />
            </Route>
          </Route>

          {/* Fallback Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
