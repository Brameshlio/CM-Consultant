import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { User, Mail, Phone, Lock, Building, ArrowRight, AlertCircle } from 'lucide-react';

export const ClientRegister: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm_password: '',
    business_name: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirm_password) {
      setError('Passwords do not match');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await api.post('/auth/register', formData);
      login(res.data.access_token, res.data.user);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full oyster-card p-8 sm:p-10 space-y-8 animate-fade-in">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#6C4FF7] text-white flex items-center justify-center font-black text-2xl mx-auto shadow-md">
            CM
          </div>
          <h2 className="text-2xl font-extrabold text-[#171717]">Create Client Account</h2>
          <p className="text-xs text-[#5F5F6B]">Register to book consultations and track accounts enquiries.</p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-[#D64545] rounded-xl text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-[#D64545]" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          <div>
            <label className="block text-[#171717] uppercase mb-1">Full Name *</label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ramesh Kumar"
                className="w-full pl-10 pr-4 py-2.5 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#171717] uppercase mb-1">Email *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="ramesh@company.com"
                  className="w-full pl-10 pr-4 py-2.5 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#171717] uppercase mb-1">Phone *</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="9876543210"
                  className="w-full pl-10 pr-4 py-2.5 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[#171717] uppercase mb-1">Business / Company</label>
            <div className="relative">
              <Building className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={formData.business_name}
                onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                placeholder="Ramesh Enterprises"
                className="w-full pl-10 pr-4 py-2.5 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#171717] uppercase mb-1">Password *</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="At least 6 chars"
                  className="w-full pl-10 pr-4 py-2.5 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#171717] uppercase mb-1">Confirm Password *</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  value={formData.confirm_password}
                  onChange={(e) => setFormData({ ...formData, confirm_password: e.target.value })}
                  placeholder="Re-type password"
                  className="w-full pl-10 pr-4 py-2.5 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold py-3.5 rounded-full text-sm shadow flex items-center justify-center space-x-2 mt-2"
          >
            <span>{loading ? 'Creating Account...' : 'Complete Registration'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-[#E7E5E7] text-center text-xs text-[#5F5F6B]">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#6C4FF7] hover:underline">
            Log In Here
          </Link>
        </div>
      </div>
    </div>
  );
};
