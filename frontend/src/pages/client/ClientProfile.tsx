import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, Building, Calendar, ShieldCheck } from 'lucide-react';

export const ClientProfile: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
      
      <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
        
        {/* Profile Header */}
        <div className="flex items-center space-x-4 border-b border-gray-100 pb-6">
          <div className="w-16 h-16 rounded-full bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center font-bold text-2xl shadow">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-[#1a1a2e]">{user.name}</h1>
            <span className="inline-block mt-1 px-3 py-1 bg-[#c9a84c]/10 text-[#c9a84c] text-xs font-bold rounded-full border border-[#c9a84c]/20">
              {user.role} ACCOUNT
            </span>
          </div>
        </div>

        {/* Info Grid */}
        <div className="space-y-4 text-sm">
          
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-bold text-gray-500 uppercase">Email Address</span>
            </div>
            <span className="font-semibold text-gray-900">{user.email}</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-bold text-gray-500 uppercase">Phone Number</span>
            </div>
            <span className="font-semibold text-gray-900">{user.phone}</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center space-x-3">
              <Building className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-bold text-gray-500 uppercase">Business / Enterprise</span>
            </div>
            <span className="font-semibold text-gray-900">{user.business_name || 'Individual / Unspecified'}</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
            <div className="flex items-center space-x-3">
              <Calendar className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-bold text-gray-500 uppercase">Registered Date</span>
            </div>
            <span className="font-semibold text-gray-900">
              {new Date(user.created_at).toLocaleDateString()}
            </span>
          </div>

        </div>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1.5 text-emerald-600">
            <ShieldCheck className="w-4 h-4" />
            <span>End-to-End JWT Session Security</span>
          </div>
          <span>ID: USR-#{user.id}</span>
        </div>

      </div>

    </div>
  );
};
