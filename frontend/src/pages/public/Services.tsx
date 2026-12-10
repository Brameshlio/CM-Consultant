import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../../types';
import api from '../../services/api';
import { Calculator, PieChart, Video, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';

export const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        console.error('Failed to fetch services:', err);
        setError('Failed to load services. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const getServiceIcon = (index: number) => {
    switch (index % 4) {
      case 0:
        return <Calculator className="w-8 h-8 text-[#c9a84c]" />;
      case 1:
        return <PieChart className="w-8 h-8 text-[#c9a84c]" />;
      case 2:
        return <Video className="w-8 h-8 text-[#c9a84c]" />;
      default:
        return <Briefcase className="w-8 h-8 text-[#c9a84c]" />;
    }
  };

  return (
    <div className="py-12 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-[#c9a84c] uppercase tracking-widest">
          OUR CONSULTANCY CATALOG
        </span>
        <h1 className="text-4xl font-extrabold text-[#1a1a2e]">
          Services Offered by CM Consultant
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed">
          Comprehensive business advisory, accounts management, and cost control solutions tailored to meet your strategic objectives.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="py-20 text-center space-y-4">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#c9a84c] mx-auto" />
            <p className="text-sm text-gray-500">Loading service catalog...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-700 p-6 rounded-xl text-center max-w-md mx-auto text-sm">
            {error}
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            No active services found at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-[#1a1a2e] flex items-center justify-center">
                    {getServiceIcon(index)}
                  </div>

                  <h3 className="text-2xl font-bold text-[#1a1a2e]">
                    {service.name}
                  </h3>

                  <p className="text-xs font-semibold text-[#c9a84c] uppercase tracking-wider">
                    {service.short_description}
                  </p>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-8 mt-6 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-emerald-600 flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-1" /> Active Consultancy Service
                  </span>

                  <Link
                    to="/book-consultation"
                    className="bg-[#1a1a2e] hover:bg-[#16213e] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors flex items-center space-x-1.5"
                  >
                    <span>Request Service</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#c9a84c]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Booking CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1a1a2e] text-white p-10 rounded-2xl text-center space-y-4 border border-gray-800">
          <h2 className="text-2xl font-bold">Need Custom Advisory Solutions?</h2>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto">
            Book an initial consultation to discuss your company's specific financial structure and accounts management requirements with Chethan Gowda.
          </p>
          <div>
            <Link
              to="/book-consultation"
              className="inline-block bg-[#c9a84c] text-[#1a1a2e] font-bold text-xs px-8 py-3 rounded-lg hover:bg-[#d4b85c] transition-colors"
            >
              Book Your Consultation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
