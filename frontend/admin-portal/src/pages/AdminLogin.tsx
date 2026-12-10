import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Lock, Mail, KeyRound, AlertCircle, Shield } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await api.post('/auth/login', formData);
      const user = res.data.user;

      if (user.role !== 'ADMIN') {
        setError('Access denied. This portal is strictly for CM Consultant administrative personnel.');
        return;
      }

      login(res.data.access_token, user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid consultancy admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#17152A] flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-[#1F1C38] p-8 sm:p-10 rounded-[28px] border border-gray-800 shadow-2xl space-y-8 animate-fade-in relative z-10">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#6C4FF7] text-white flex items-center justify-center font-black text-2xl mx-auto shadow-lg">
            CM
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              CM CONSULTANT
            </h2>
            <p className="text-xs font-bold text-[#A994FF] tracking-widest uppercase mt-1">
              ADMIN PORTAL
            </p>
          </div>
          <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-[11px] font-semibold border border-emerald-500/20">
            <Shield className="w-3.5 h-3.5" />
            <span>Authorized Personnel Only</span>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl text-xs flex items-center space-x-2.5">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 text-xs font-semibold">
          <div>
            <label className="block text-gray-300 uppercase mb-2">Administrator Email</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-500 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="admin@cmconsultant.com"
                className="w-full pl-11 pr-4 py-3 bg-[#17152A] border border-gray-700 text-white rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 uppercase mb-2">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-500 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3 bg-[#17152A] border border-gray-700 text-white rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-extrabold py-3.5 rounded-full text-sm shadow-lg flex items-center justify-center space-x-2"
          >
            <KeyRound className="w-4 h-4" />
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
          </button>
        </form>

        <div className="pt-4 border-t border-gray-800 text-center text-[11px] text-gray-500">
          CM Consultant Private Administration Portal
        </div>
      </div>
    </div>
  );
};
