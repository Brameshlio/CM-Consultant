import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Calendar,
  Briefcase,
  BarChart3,
  Settings,
  LogOut,
  X,
} from 'lucide-react';

interface AdminSidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  mobileOpen = false,
  setMobileOpen = () => {},
}) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/consultancy/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/consultancy/dashboard', icon: LayoutDashboard },
    { name: 'Enquiries', path: '/consultancy/enquiries', icon: MessageSquare },
    { name: 'Clients', path: '/consultancy/clients', icon: Users },
    { name: 'Appointments', path: '/consultancy/appointments', icon: Calendar },
    { name: 'Services', path: '/consultancy/services', icon: Briefcase },
    { name: 'Analytics', path: '/consultancy/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/consultancy/settings', icon: Settings },
  ];

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-[#1a1a2e] text-white border-r border-gray-800 w-64">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-gray-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded bg-[#c9a84c] flex items-center justify-center font-bold text-[#1a1a2e] text-xl shadow">
              CM
            </div>
            <div>
              <h2 className="font-extrabold text-sm tracking-wider text-white">
                CM CONSULTANT
              </h2>
              <span className="text-[10px] text-[#c9a84c] tracking-widest uppercase block font-medium">
                Admin Portal
              </span>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="px-4 py-6 space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#c9a84c] text-[#1a1a2e] font-semibold shadow-md'
                    : 'text-gray-300 hover:bg-[#16213e] hover:text-[#c9a84c]'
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
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3 shrink-0" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block h-screen sticky top-0 shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-xs">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
