import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import api from '../../services/api';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);
    try {
      const res = await api.post('/contact', formData);
      setSuccess(res.data.message || 'Your message has been sent successfully.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err: any) {
      setError('Failed to send message. Please check your entries.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-16 space-y-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-[#6C4FF7] uppercase tracking-widest">GET IN TOUCH</span>
        <h1 className="text-4xl font-extrabold text-[#171717]">Contact CM Consultant</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="bg-[#17152A] text-white p-8 rounded-[24px] space-y-8 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold text-[#A994FF] border-b border-gray-800 pb-4">Mysuru Office</h3>
            <p className="text-xs text-gray-400 mt-2">Consultant Chethan Gowda is available for scheduled online & in-person advisory.</p>
          </div>
          <div className="space-y-6 text-sm text-gray-300">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-[#6C4FF7]" />
              <span>Mysuru, Karnataka</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-[#6C4FF7]" />
              <span>89707 77866</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-[#6C4FF7]" />
              <span className="break-all">cmconsultant28.gmail.com</span>
            </div>
          </div>
          <div className="bg-[#1F1C38] p-4 rounded-xl text-xs text-gray-400 text-center">
            Mon - Sat: 9:00 AM - 6:00 PM IST
          </div>
        </div>

        <div className="lg:col-span-2 oyster-card p-8 sm:p-10 space-y-6">
          <h3 className="text-2xl font-bold text-[#171717]">Send Message</h3>
          {success && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 text-[#238B6E] rounded-xl text-sm flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>{success}</span>
            </div>
          )}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-[#D64545] rounded-xl text-sm flex items-center space-x-2">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6 text-xs font-semibold">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#171717] mb-2 uppercase">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
              <div>
                <label className="block text-[#171717] mb-2 uppercase">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
            </div>
            <div>
              <label className="block text-[#171717] mb-2 uppercase">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="9876543210"
                className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>
            <div>
              <label className="block text-[#171717] mb-2 uppercase">Message *</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your query..."
                className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl text-sm font-normal outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold py-4 rounded-full text-sm shadow flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
