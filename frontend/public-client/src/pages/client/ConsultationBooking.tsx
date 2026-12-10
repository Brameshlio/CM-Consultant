import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Service } from '../../types';
import api from '../../services/api';
import { Calendar, Clock, Send, CheckCircle2, AlertCircle, Briefcase } from 'lucide-react';

export const ConsultationBooking: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    business_name: user?.business_name || '',
    service_id: '',
    preferred_date: '',
    preferred_time: '10:00 AM',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data);
        if (res.data.length > 0) {
          setFormData((prev) => ({ ...prev, service_id: res.data[0].id.toString() }));
        }
      } catch (err) {
        console.error('Failed to load services:', err);
      }
    };
    fetchServices();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.service_id) {
      setError('Please select a service');
      return;
    }
    if (formData.preferred_date < today) {
      setError('Appointment date cannot be in the past');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await api.post('/enquiries', {
        ...formData,
        service_id: parseInt(formData.service_id, 10),
      });
      setSuccess(true);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to submit consultation request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-[#6C4FF7] uppercase tracking-widest">CM CONSULTANT</span>
        <h1 className="text-3xl font-extrabold text-[#171717]">Book a Strategic Consultation</h1>
        <p className="text-xs text-[#5F5F6B]">Submit your requirements. Chethan Gowda and the team will review and confirm your session.</p>
      </div>

      {success ? (
        <div className="bg-white p-10 rounded-[24px] border border-[#E7E5E7] shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#238B6E] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-[#171717]">Request Submitted Successfully!</h2>
          <p className="text-sm text-[#5F5F6B]">Your enquiry initial status is set to <strong className="text-[#6C4FF7]">NEW</strong>. We will review and contact you shortly.</p>
          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={() => navigate('/my-enquiries')}
              className="bg-[#6C4FF7] text-white font-bold text-xs px-6 py-3 rounded-full hover:bg-[#5a3ee3]"
            >
              Track My Enquiries
            </button>
            <button
              onClick={() => setSuccess(false)}
              className="bg-[#EEE9FF] text-[#6C4FF7] font-bold text-xs px-6 py-3 rounded-full"
            >
              Submit Another
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 sm:p-10 rounded-[24px] border border-[#E7E5E7] shadow-xl space-y-6">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-[#D64545] rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6 text-xs font-semibold">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#171717] uppercase mb-2">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl font-normal text-sm outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
              <div>
                <label className="block text-[#171717] uppercase mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl font-normal text-sm outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#171717] uppercase mb-2">Phone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl font-normal text-sm outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
              <div>
                <label className="block text-[#171717] uppercase mb-2">Business / Company</label>
                <input
                  type="text"
                  value={formData.business_name}
                  onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl font-normal text-sm outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#171717] uppercase mb-2">Service Required *</label>
              <select
                required
                value={formData.service_id}
                onChange={(e) => setFormData({ ...formData, service_id: e.target.value })}
                className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl font-normal text-sm bg-white outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {s.short_description}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#171717] uppercase mb-2">Preferred Date *</label>
                <input
                  type="date"
                  required
                  min={today}
                  value={formData.preferred_date}
                  onChange={(e) => setFormData({ ...formData, preferred_date: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl font-normal text-sm outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                />
              </div>
              <div>
                <label className="block text-[#171717] uppercase mb-2">Preferred Time *</label>
                <select
                  value={formData.preferred_time}
                  onChange={(e) => setFormData({ ...formData, preferred_time: e.target.value })}
                  className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl font-normal text-sm bg-white outline-none focus:ring-2 focus:ring-[#6C4FF7]"
                >
                  <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                  <option value="11:30 AM">11:30 AM - 12:30 PM</option>
                  <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                  <option value="04:00 PM">04:00 PM - 05:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[#171717] uppercase mb-2">Message *</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your advisory requirements..."
                className="w-full px-4 py-3 border border-[#E7E5E7] rounded-xl font-normal text-sm outline-none focus:ring-2 focus:ring-[#6C4FF7]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold py-4 rounded-full text-sm shadow flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Submitting...' : 'Submit Consultation Request'}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
