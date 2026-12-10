import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { LayoutDashboard, Calendar, MessageSquare, User } from 'lucide-react';

export const ClientLayout: React.FC = () => {
  const clientNav = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Book Consultation', path: '/book-consultation', icon: Calendar },
    { name: 'My Enquiries', path: '/my-enquiries', icon: MessageSquare },
    { name: 'My Appointments', path: '/my-appointments', icon: Calendar },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      {/* Sub-header Navigation for Client Area */}
      <div className="bg-[#16213e] text-white border-b border-gray-800 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <div className="flex space-x-6 py-3">
            {clientNav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-2 text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-[#c9a84c] text-[#1a1a2e]'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                  }`
                }
              >
                <item.icon className="w-3.5 h-3.5" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};
