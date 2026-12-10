import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Mail, Phone, Building, Calendar, ShieldCheck } from 'lucide-react';

export const ClientProfile: React.FC = () => {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-[24px] border border-[#E7E5E7] shadow-sm space-y-6">
        <div className="flex items-center space-x-4 border-b border-[#E7E5E7] pb-6">
          <div className="w-16 h-16 rounded-full bg-[#6C4FF7] text-white flex items-center justify-center font-bold text-2xl shadow">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-[#171717]">{user.name}</h1>
            <span className="inline-block mt-1 px-3 py-1 bg-[#EEE9FF] text-[#6C4FF7] text-xs font-bold rounded-full">
              {user.role} ACCOUNT
            </span>
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div className="flex justify-between items-center p-4 bg-[#F7F5FF] rounded-2xl border border-[#EEE9FF]">
            <div className="flex items-center space-x-3 text-[#5F5F6B]">
              <Mail className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Email</span>
            </div>
            <span className="font-semibold text-[#171717]">{user.email}</span>
          </div>

          <div className="flex justify-between items-center p-4 bg-[#F7F5FF] rounded-2xl border border-[#EEE9FF]">
            <div className="flex items-center space-x-3 text-[#5F5F6B]">
              <Phone className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Phone</span>
            </div>
            <span className="font-semibold text-[#171717]">{user.phone}</span>
          </div>

          <div className="flex justify-between items-center p-4 bg-[#F7F5FF] rounded-2xl border border-[#EEE9FF]">
            <div className="flex items-center space-x-3 text-[#5F5F6B]">
              <Building className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Business / Enterprise</span>
            </div>
            <span className="font-semibold text-[#171717]">{user.business_name || 'Individual'}</span>
          </div>

          <div className="flex justify-between items-center p-4 bg-[#F7F5FF] rounded-2xl border border-[#EEE9FF]">
            <div className="flex items-center space-x-3 text-[#5F5F6B]">
              <Calendar className="w-4 h-4" />
              <span className="text-xs font-bold uppercase">Registered</span>
            </div>
            <span className="font-semibold text-[#171717]">{new Date(user.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
