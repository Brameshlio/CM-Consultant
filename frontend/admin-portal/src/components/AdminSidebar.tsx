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
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Enquiries', path: '/enquiries', icon: MessageSquare },
    { name: 'Clients', path: '/clients', icon: Users },
    { name: 'Appointments', path: '/appointments', icon: Calendar },
    { name: 'Services', path: '/services', icon: Briefcase },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-white text-[#171717] border-r border-[#E7E5E7] w-[250px]">
      <div>
        {/* Brand Header */}
        <div className="p-6 border-b border-[#E7E5E7] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#6C4FF7] flex items-center justify-center font-black text-white text-xl shadow">
              CM
            </div>
            <div>
              <h2 className="font-extrabold text-sm tracking-tight text-[#171717]">
                CM CONSULTANT
              </h2>
              <span className="text-[10px] text-[#6C4FF7] font-bold tracking-widest uppercase block">
                ADMIN PORTAL
              </span>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-gray-400 hover:text-gray-600"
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
              end={item.path === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all ${
                  isActive
                    ? 'bg-[#EEE9FF] text-[#6C4FF7]'
                    : 'text-[#5F5F6B] hover:bg-[#F8F9FB] hover:text-[#6C4FF7]'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3 shrink-0" />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer Links */}
      <div className="p-4 border-t border-[#E7E5E7] space-y-1">
        <NavLink
          to="/settings"
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) =>
            `flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all ${
              isActive
                ? 'bg-[#EEE9FF] text-[#6C4FF7]'
                : 'text-[#5F5F6B] hover:bg-[#F8F9FB] hover:text-[#6C4FF7]'
            }`
          }
        >
          <Settings className="w-5 h-5 mr-3 shrink-0" />
          Settings
        </NavLink>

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
          <div className="relative z-10 w-[250px]">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
