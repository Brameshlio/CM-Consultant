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

  // Set minimum date to today (YYYY-MM-DD)
  const today = new Date().toISOString().split('T')[0];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.service_id) {
      setError('Please select a service');
      return;
    }

    if (formData.preferred_date < today) {
      setError('Preferred appointment date cannot be in the past');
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
      if (err.response?.data?.detail) {
        setError(
          Array.isArray(err.response.data.detail)
            ? err.response.data.detail[0]?.msg || 'Validation failed'
            : err.response.data.detail
        );
      } else {
        setError('Failed to submit consultation request.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-[#c9a84c] uppercase tracking-widest">
          CM CONSULTANT
        </span>
        <h1 className="text-3xl font-extrabold text-[#1a1a2e]">
          Book a Strategic Consultation
        </h1>
        <p className="text-xs text-gray-500 max-w-lg mx-auto">
          Submit your requirements and preferred timeline. Chethan Gowda and the team will review and confirm your session.
        </p>
      </div>

      {success ? (
        <div className="bg-white p-10 rounded-2xl border border-gray-200 shadow-xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Request Submitted Successfully!</h2>
          <p className="text-sm text-gray-600 max-w-md mx-auto">
            Your consultation request has been submitted successfully. Initial status is set to <strong className="text-blue-600">NEW</strong>. We will contact you to confirm the appointment.
          </p>
          <div className="pt-4 flex justify-center space-x-4">
            <button
              onClick={() => navigate('/my-enquiries')}
              className="bg-[#1a1a2e] text-white font-bold text-xs px-6 py-3 rounded-xl hover:bg-[#16213e] transition-colors"
            >
              Track My Enquiries
            </button>
            <button
              onClick={() => setSuccess(false)}
              className="bg-gray-100 text-gray-700 font-bold text-xs px-6 py-3 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 sm:p-10 rounded-2xl border border-gray-200 shadow-xl space-y-6">
          
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Client Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Business / Company Name
                </label>
                <input
                  type="text"
                  name="business_name"
                  value={formData.business_name}
                  onChange={handleChange}
                  placeholder="Your enterprise name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            {/* Service Selection */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Service Required *
              </label>
              <div className="relative">
                <Briefcase className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
                <select
                  name="service_id"
                  required
                  value={formData.service_id}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} — {s.short_description}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Preferred Date *
                </label>
                <div className="relative">
                  <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
                  <input
                    type="date"
                    name="preferred_date"
                    required
                    min={today}
                    value={formData.preferred_date}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Preferred Time Slot *
                </label>
                <div className="relative">
                  <Clock className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
                  <select
                    name="preferred_time"
                    required
                    value={formData.preferred_time}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all"
                  >
                    <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                    <option value="11:30 AM">11:30 AM - 12:30 PM</option>
                    <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                    <option value="04:00 PM">04:00 PM - 05:00 PM</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Consultation Message / Objectives *
              </label>
              <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Briefly describe your accounts management, cost auditing, or business advice needs..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1a1a2e] hover:bg-[#16213e] text-white font-bold py-4 rounded-xl text-sm transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <span>Submitting Request...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 text-[#c9a84c]" />
                  <span>Submit Consultation Request</span>
                </>
              )}
            </button>

          </form>

        </div>
      )}

    </div>
  );
};
