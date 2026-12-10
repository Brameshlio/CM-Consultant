import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { Shield, Lock, Mail, ArrowRight, AlertCircle, KeyRound } from 'lucide-react';

export const ConsultancyLogin: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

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
      navigate('/consultancy/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid consultancy admin credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex items-center justify-center p-4">
      {/* Ambient glow effect */}
      <div className="absolute w-96 h-96 bg-[#c9a84c]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full space-y-8 bg-[#16213e] p-8 sm:p-10 rounded-3xl border border-gray-800 shadow-2xl relative z-10 animate-fade-in">
        
        {/* Portal Branding */}
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#c9a84c] text-[#1a1a2e] flex items-center justify-center font-black text-2xl mx-auto shadow-lg">
            CM
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-wider">
              CM CONSULTANT
            </h2>
            <p className="text-xs font-semibold text-[#c9a84c] tracking-widest uppercase mt-1">
              CONSULTANCY MANAGEMENT PORTAL
            </p>
          </div>
          <div className="inline-flex items-center space-x-1.5 bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-[11px] font-medium border border-emerald-500/20">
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

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
              Administrator Email
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-500 absolute left-3 top-3.5" />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@cmconsultant.com"
                className="w-full pl-10 pr-4 py-3 bg-[#1a1a2e] border border-gray-700 text-white rounded-xl text-sm focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all placeholder-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-500 absolute left-3 top-3.5" />
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[#1a1a2e] border border-gray-700 text-white rounded-xl text-sm focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all placeholder-gray-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#c9a84c] hover:bg-[#d4b85c] text-[#1a1a2e] font-extrabold py-3.5 rounded-xl text-sm transition-all shadow-lg hover:shadow-[#c9a84c]/20 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <KeyRound className="w-4 h-4" />
                <span>Enter Admin Portal</span>
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-gray-800 text-center text-xs text-gray-500">
          Return to{' '}
          <a href="/" className="text-gray-300 hover:text-[#c9a84c] underline">
            Public Website
          </a>
        </div>

      </div>
    </div>
  );
};
