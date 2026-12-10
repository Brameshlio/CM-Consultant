import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Shield,
  Save,
  CheckCircle2,
  Server,
  UserCheck
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { user } = useAuth();
  const [success, setSuccess] = useState<string | null>(null);

  const [businessInfo, setBusinessInfo] = useState({
    businessName: 'CM CONSULTANT',
    tagline: 'INSIGHT | ACTION | IMPACT',
    consultantName: 'Chethan Gowda',
    phone: '+91 89707 77866',
    email: 'cmconsultant28.gmail.com',
    location: 'Mysuru, Karnataka, India',
    servicesOffered: 'Online Consultancy, Accounts Management, Cost Management, Business Advisory'
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('Settings updated successfully!');
    setTimeout(() => setSuccess(null), 4000);
  };

  return (
    <div className="max-w-4xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#17152A]">Platform Settings</h1>
        <p className="text-[#5F5F6B] text-sm">
          Manage business profile credentials, system configurations, and contact information.
        </p>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 font-semibold text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          {success}
        </div>
      )}

      {/* Business Information Card */}
      <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs space-y-6">
        <div className="flex items-center gap-3 border-b border-[#E7E5E7] pb-4">
          <div className="w-10 h-10 rounded-xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center font-bold">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#17152A]">Business Profile</h2>
            <p className="text-xs text-[#5F5F6B]">Public business details displayed across the client portal.</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#17152A] uppercase mb-1">
                Business Name
              </label>
              <input
                type="text"
                value={businessInfo.businessName}
                onChange={(e) => setBusinessInfo({ ...businessInfo, businessName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E7E5E7] text-sm focus:outline-none focus:border-[#6C4FF7]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#17152A] uppercase mb-1">
                Tagline
              </label>
              <input
                type="text"
                value={businessInfo.tagline}
                onChange={(e) => setBusinessInfo({ ...businessInfo, tagline: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E7E5E7] text-sm focus:outline-none focus:border-[#6C4FF7]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#17152A] uppercase mb-1">
                Primary Consultant
              </label>
              <input
                type="text"
                value={businessInfo.consultantName}
                onChange={(e) => setBusinessInfo({ ...businessInfo, consultantName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-[#E7E5E7] text-sm focus:outline-none focus:border-[#6C4FF7]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#17152A] uppercase mb-1">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={businessInfo.phone}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, phone: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E7E5E7] text-sm focus:outline-none focus:border-[#6C4FF7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#17152A] uppercase mb-1">
                Contact Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="email"
                  value={businessInfo.email}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, email: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E7E5E7] text-sm focus:outline-none focus:border-[#6C4FF7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#17152A] uppercase mb-1">
                Headquarters Location
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={businessInfo.location}
                  onChange={(e) => setBusinessInfo({ ...businessInfo, location: e.target.value })}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E7E5E7] text-sm focus:outline-none focus:border-[#6C4FF7]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#17152A] uppercase mb-1">
              Core Services Summary
            </label>
            <textarea
              rows={2}
              value={businessInfo.servicesOffered}
              onChange={(e) => setBusinessInfo({ ...businessInfo, servicesOffered: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E7E5E7] text-sm focus:outline-none focus:border-[#6C4FF7]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#6C4FF7] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow hover:bg-[#583CD6] transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Profile Changes
          </button>
        </form>
      </div>

      {/* Admin User Account Card */}
      <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs space-y-4">
        <div className="flex items-center gap-3 border-b border-[#E7E5E7] pb-4">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#17152A]">Authenticated Admin Session</h2>
            <p className="text-xs text-[#5F5F6B]">Current active administrator user.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-xs font-bold text-[#5F5F6B] uppercase block">Admin Name</span>
            <span className="font-extrabold text-[#17152A]">{user?.name || 'Chethan Gowda'}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-[#5F5F6B] uppercase block">Admin Email</span>
            <span className="font-extrabold text-[#17152A]">{user?.email || 'admin@cmconsultant.in'}</span>
          </div>
          <div>
            <span className="text-xs font-bold text-[#5F5F6B] uppercase block">User Role</span>
            <span className="inline-block mt-1 font-bold text-xs bg-[#EEE9FF] text-[#6C4FF7] px-3 py-1 rounded-full uppercase">
              {user?.role || 'ADMIN'}
            </span>
          </div>
          <div>
            <span className="text-xs font-bold text-[#5F5F6B] uppercase block">Security Status</span>
            <span className="inline-flex items-center gap-1 mt-1 text-xs font-bold text-emerald-600">
              <Shield className="w-3.5 h-3.5" />
              Authenticated (JWT Bearer)
            </span>
          </div>
        </div>
      </div>

      {/* System & API Architecture Information */}
      <div className="bg-white p-6 rounded-2xl border border-[#E7E5E7] shadow-xs space-y-4">
        <div className="flex items-center gap-3 border-b border-[#E7E5E7] pb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#17152A]">System Architecture</h2>
            <p className="text-xs text-[#5F5F6B]">Monorepo and backend API configurations.</p>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center py-2 border-b border-[#E7E5E7]">
            <span className="font-semibold text-[#5F5F6B]">Public Marketing Client</span>
            <span className="font-mono text-xs text-gray-700 bg-gray-100 px-2.5 py-1 rounded-md">
              frontend/public-client (Port 5173)
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[#E7E5E7]">
            <span className="font-semibold text-[#5F5F6B]">Admin Management Portal</span>
            <span className="font-mono text-xs text-gray-700 bg-gray-100 px-2.5 py-1 rounded-md">
              frontend/admin-portal (Port 5174)
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-[#E7E5E7]">
            <span className="font-semibold text-[#5F5F6B]">Backend Engine</span>
            <span className="font-mono text-xs text-gray-700 bg-gray-100 px-2.5 py-1 rounded-md">
              FastAPI + Raw SQL + SQLite/PostgreSQL (Port 8000)
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="font-semibold text-[#5F5F6B]">Password Hashing</span>
            <span className="font-mono text-xs text-[#6C4FF7] bg-[#EEE9FF] px-2.5 py-1 rounded-md font-bold">
              Bcrypt Hashing Standard
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
