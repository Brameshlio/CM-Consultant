import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from '../components/AdminSidebar';
import { AdminHeader } from '../components/AdminHeader';

export const AdminLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = (pathname: string): string => {
    if (pathname.includes('/dashboard')) return 'Consultancy Overview';
    if (pathname.includes('/enquiries')) return 'Enquiry Management';
    if (pathname.includes('/clients')) return 'Client Directory';
    if (pathname.includes('/appointments')) return 'Appointment Schedule';
    if (pathname.includes('/services')) return 'Service Catalog Management';
    if (pathname.includes('/analytics')) return 'Business Analytics';
    if (pathname.includes('/settings')) return 'Portal Settings';
    return 'Consultancy Admin';
  };

  return (
    <div className="min-h-screen flex bg-gray-100 font-sans">
      <AdminSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          onMenuClick={() => setMobileOpen(true)}
          title={getPageTitle(location.pathname)}
        />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
