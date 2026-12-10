import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  MessageSquare,
  CalendarPlus,
  Calendar,
  User,
  LogOut,
  X,
} from 'lucide-react';

interface ClientSidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

export const ClientSidebar: React.FC<ClientSidebarProps> = ({
  mobileOpen = false,
  setMobileOpen = () => {},
}) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Enquiries', path: '/my-enquiries', icon: MessageSquare },
    { name: 'Book Consultation', path: '/book-consultation', icon: CalendarPlus },
    { name: 'Appointments', path: '/my-appointments', icon: Calendar },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-white text-[#171717] border-r border-[#E7E5E7] w-64">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-[#E7E5E7] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#6C4FF7] flex items-center justify-center font-black text-white text-lg">
              CM
            </div>
            <div>
              <h2 className="font-extrabold text-sm tracking-tight text-[#171717]">
                CM CONSULTANT
              </h2>
              <span className="text-[9px] text-[#6C4FF7] font-bold tracking-widest uppercase block">
                Client Portal
              </span>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-[#5F5F6B] hover:text-[#171717]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-6 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all ${
                  isActive
                    ? 'bg-[#EEE9FF] text-[#6C4FF7]'
                    : 'text-[#5F5F6B] hover:bg-[#F7F5FF] hover:text-[#6C4FF7]'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3 shrink-0" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Logout Footer */}
      <div className="p-4 border-t border-[#E7E5E7]">
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3 shrink-0" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block h-screen sticky top-0 shrink-0">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-xs">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
