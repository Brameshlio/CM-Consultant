import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Shield, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="py-16 space-y-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-[#6C4FF7] uppercase tracking-widest">
          ABOUT CM CONSULTANT
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#171717] tracking-tight">
          Empowering Enterprises with Financial Clarity
        </h1>
        <p className="text-[#5F5F6B] max-w-2xl mx-auto text-base leading-relaxed">
          CM Consultant is a specialized practice providing accounts management, cost control, and strategic business advisory based in Mysuru.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-[#171717]">
              Chethan Gowda & Practice Profile
            </h2>
            <p className="text-[#5F5F6B] text-sm leading-relaxed">
              Founded by Chethan Gowda, CM Consultant bridge complex financial data with practical operational execution. We work directly with business owners to optimize operational margins and establish clear financial accounting.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#F7F5FF] p-6 rounded-2xl border border-[#EEE9FF] space-y-2">
                <Target className="w-6 h-6 text-[#6C4FF7]" />
                <h3 className="font-bold text-[#171717] text-sm">Strategic Focus</h3>
                <p className="text-xs text-[#5F5F6B]">Data-driven analysis aimed at maximizing profitability.</p>
              </div>
              <div className="bg-[#F7F5FF] p-6 rounded-2xl border border-[#EEE9FF] space-y-2">
                <Shield className="w-6 h-6 text-[#6C4FF7]" />
                <h3 className="font-bold text-[#171717] text-sm">Rigor & Integrity</h3>
                <p className="text-xs text-[#5F5F6B]">Strict data protection and transparent reporting.</p>
              </div>
            </div>
          </div>

          <div className="bg-[#17152A] text-white p-10 rounded-[28px] space-y-6 shadow-xl">
            <h3 className="text-xl font-bold text-[#A994FF] border-b border-gray-800 pb-4">
              Verified Practice Details
            </h3>
            <div className="space-y-4 text-sm text-gray-300">
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span>Business Name</span>
                <span className="font-bold text-white">CM Consultant</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span>Consultant</span>
                <span className="font-bold text-white">Chethan Gowda</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span>Location</span>
                <span className="font-bold text-white">Mysuru, Karnataka</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span>Phone</span>
                <span className="font-bold text-[#A994FF]">89707 77866</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span>Email</span>
                <span className="font-bold text-white">cmconsultant28.gmail.com</span>
              </div>
            </div>
            <div className="pt-2 text-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center space-x-2 bg-[#6C4FF7] text-white font-bold text-xs px-6 py-3 rounded-full hover:bg-[#5a3ee3]"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
