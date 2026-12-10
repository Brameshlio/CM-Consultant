import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Service } from '../../types';
import api from '../../services/api';
import { Calculator, PieChart, Video, Briefcase, ArrowRight, CheckCircle2 } from 'lucide-react';

export const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (err) {
        console.error('Failed to load services:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="py-16 space-y-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-[#6C4FF7] uppercase tracking-widest">
          CATALOG
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#171717] tracking-tight">
          Consultancy Offerings
        </h1>
        <p className="text-[#5F5F6B] max-w-2xl mx-auto text-base">
          Dynamic services catalog fetched directly from CM Consultant database.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="py-20 text-center text-sm text-[#5F5F6B]">Loading active services...</div>
        ) : services.length === 0 ? (
          <div className="text-center py-12 text-[#5F5F6B] text-sm">No services listed at the moment.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((s, idx) => (
              <div key={s.id} className="oyster-card p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center font-bold">
                    {idx === 0 ? <Video className="w-6 h-6" /> : idx === 1 ? <Calculator className="w-6 h-6" /> : idx === 2 ? <PieChart className="w-6 h-6" /> : <Briefcase className="w-6 h-6" />}
                  </div>
                  <h3 className="text-2xl font-bold text-[#171717]">{s.name}</h3>
                  <p className="text-xs font-bold text-[#6C4FF7] uppercase tracking-wider">{s.short_description}</p>
                  <p className="text-sm text-[#5F5F6B] leading-relaxed">{s.description}</p>
                </div>
                <div className="pt-6 border-t border-[#E7E5E7] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#238B6E] flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-1" /> Active Service
                  </span>
                  <Link
                    to="/book-consultation"
                    className="bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all shadow"
                  >
                    Request Service
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
