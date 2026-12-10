import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from '../components/AdminSidebar';
import { AdminTopBar } from '../components/AdminTopBar';

export const AdminLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = (path: string): string => {
    if (path === '/') return 'Consultancy Overview';
    if (path.includes('/enquiries')) return 'Enquiry Management';
    if (path.includes('/clients')) return 'Client Directory';
    if (path.includes('/appointments')) return 'Appointment Schedule';
    if (path.includes('/services')) return 'Service Catalog Management';
    if (path.includes('/analytics')) return 'Business Analytics';
    if (path.includes('/settings')) return 'Portal Settings';
    return 'Admin Portal';
  };

  return (
    <div className="min-h-screen flex bg-[#F8F9FB] font-sans">
      <AdminSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminTopBar
          onMenuClick={() => setMobileOpen(true)}
          title={getPageTitle(location.pathname)}
        />
        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
