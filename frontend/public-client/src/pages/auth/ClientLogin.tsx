import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';

export const ClientLogin: React.FC = () => {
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
      if (res.data.user.role === 'ADMIN') {
        setError('Admin accounts must log in through the private Admin Portal.');
        return;
      }
      login(res.data.access_token, res.data.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full oyster-card p-8 sm:p-10 space-y-8 animate-fade-in">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#6C4FF7] text-white flex items-center justify-center font-black text-2xl mx-auto shadow-md">
            CM
          </div>
          <h2 className="text-2xl font-extrabold text-[#171717]">Client Login</h2>
          <p className="text-xs text-[#5F5F6B]">Access your consultation enquiries and appointment schedule.</p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-[#D64545] rounded-xl text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#D64545]" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-[#171717] uppercase mb-2">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="client@company.com"
                className="w-full pl-10 pr-4 py-3 border border-[#E7E5E7] rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#171717] uppercase mb-2">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-[#E7E5E7] rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold py-3.5 rounded-full text-sm shadow flex items-center justify-center space-x-2"
          >
            <span>{loading ? 'Signing In...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#E7E5E7] text-center text-xs text-[#5F5F6B]">
          Don't have an account?{' '}
          <Link to="/register" className="font-bold text-[#6C4FF7] hover:underline">
            Register Here
          </Link>
        </div>
      </div>
    </div>
  );
};
