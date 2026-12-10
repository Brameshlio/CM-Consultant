import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Menu, ShieldCheck } from 'lucide-react';

interface AdminTopBarProps {
  onMenuClick?: () => void;
  title?: string;
}

export const AdminTopBar: React.FC<AdminTopBarProps> = ({ onMenuClick, title = 'Dashboard' }) => {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b border-[#E7E5E7] h-[68px] px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      <div className="flex items-center space-x-4">
        <button
          onClick={onMenuClick}
          className="md:hidden text-gray-600 hover:text-gray-900 focus:outline-none"
        >
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-extrabold text-[#171717]">{title}</h1>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden sm:flex items-center space-x-2 text-xs font-semibold bg-emerald-50 text-[#238B6E] px-3 py-1 rounded-full border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-[#238B6E]" />
          <span>Admin Portal Authorized</span>
        </div>

        <div className="flex items-center space-x-3 pl-4 border-l border-[#E7E5E7]">
          <div className="w-9 h-9 rounded-full bg-[#17152A] text-[#A994FF] flex items-center justify-center font-bold text-sm shadow">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
          </div>
          <div className="hidden md:block text-left text-xs">
            <p className="font-bold text-[#171717]">{user?.name || 'Chethan Gowda'}</p>
            <p className="text-gray-500">Lead Consultant</p>
          </div>
        </div>
      </div>
    </header>
  );
};
