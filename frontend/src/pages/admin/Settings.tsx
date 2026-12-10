import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Settings as SettingsIcon, Shield, Server, Database, Phone, Mail, MapPin } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-xl font-extrabold text-[#1a1a2e]">Consultancy Portal Settings</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          System configuration, security settings, and business profile preferences.
        </p>
      </div>

      {/* Grid of Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Practice Info */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
            <SettingsIcon className="w-5 h-5 text-[#c9a84c]" />
            <h3 className="font-bold text-[#1a1a2e] text-sm">Official Practice Information</h3>
          </div>

          <div className="space-y-3 text-xs text-gray-700">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Business Name</span>
              <span className="font-bold text-gray-900">CM Consultant</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Consultant</span>
              <span className="font-bold text-gray-900">Chethan Gowda</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Phone Number</span>
              <span className="font-bold text-[#c9a84c]">+91 89707 77866</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Official Email</span>
              <span className="font-bold text-gray-900">cmconsultant28.gmail.com</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Headquarters</span>
              <span className="font-bold text-gray-900">Mysuru, Karnataka</span>
            </div>
          </div>
        </div>

        {/* Security & Tech Stack */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
            <Shield className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-[#1a1a2e] text-sm">Security & Architecture</h3>
          </div>

          <div className="space-y-3 text-xs text-gray-700">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Authentication</span>
              <span className="font-bold text-emerald-600">JWT Token Security (24h)</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Password Hashing</span>
              <span className="font-bold text-gray-900">Bcrypt Encryption</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Database Engine</span>
              <span className="font-bold text-blue-600">SQLite (Dev) / PostgreSQL Ready</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Backend API</span>
              <span className="font-bold text-gray-900">Python FastAPI + Raw SQL</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <span className="font-semibold text-gray-500">Frontend UI</span>
              <span className="font-bold text-gray-900">React + Vite + TypeScript + Tailwind</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
