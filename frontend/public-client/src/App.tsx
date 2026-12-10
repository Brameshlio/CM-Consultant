import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PublicLayout } from './layouts/PublicLayout';
import { ClientLayout } from './layouts/ClientLayout';
import { ClientProtectedRoute } from './components/ClientProtectedRoute';

// Public Pages
import { Home } from './pages/public/Home';
import { About } from './pages/public/About';
import { Services } from './pages/public/Services';
import { Contact } from './pages/public/Contact';

// Auth Pages
import { ClientLogin } from './pages/auth/ClientLogin';
import { ClientRegister } from './pages/auth/ClientRegister';

// Client Portal Pages
import { ClientDashboard } from './pages/client/ClientDashboard';
import { ConsultationBooking } from './pages/client/ConsultationBooking';
import { ClientEnquiries } from './pages/client/ClientEnquiries';
import { ClientAppointments } from './pages/client/ClientAppointments';
import { ClientProfile } from './pages/client/ClientProfile';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Marketing Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<ClientLogin />} />
            <Route path="/register" element={<ClientRegister />} />
          </Route>

          {/* Protected Client Portal Routes */}
          <Route element={<ClientProtectedRoute />}>
            <Route element={<ClientLayout />}>
              <Route path="/dashboard" element={<ClientDashboard />} />
              <Route path="/book-consultation" element={<ConsultationBooking />} />
              <Route path="/my-enquiries" element={<ClientEnquiries />} />
              <Route path="/my-appointments" element={<ClientAppointments />} />
              <Route path="/profile" element={<ClientProfile />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
