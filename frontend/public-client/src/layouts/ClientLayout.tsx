import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ClientSidebar } from '../components/ClientSidebar';
import { useAuth } from '../context/AuthContext';
import { Menu, User as UserIcon } from 'lucide-react';

export const ClientLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex bg-[#F7F5FF] font-sans">
      <ClientSidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Client Header Bar */}
        <header className="bg-white border-b border-[#E7E5E7] px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden text-[#171717] p-1"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-bold text-[#171717]">Client Management Portal</h1>
          </div>

          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center font-bold text-xs">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-semibold text-[#171717] hidden sm:inline">
              {user?.name}
            </span>
          </div>
        </header>

        <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
