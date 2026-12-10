import React from 'react';
import { Link } from 'react-router-dom';
import { UserCheck, Target, Shield, Compass, ArrowRight, Building } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="py-12 space-y-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-[#c9a84c] uppercase tracking-widest">
          ABOUT CM CONSULTANT
        </span>
        <h1 className="text-4xl font-extrabold text-[#1a1a2e]">
          Empowering Businesses with Financial Clarity & Operational Efficiency
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto text-sm leading-relaxed">
          CM Consultant is a dedicated consultancy practice offering specialized financial accounts management, strategic cost management, and online business advisory services.
        </p>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-[#1a1a2e]">
              About Chethan Gowda & CM Consultant
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Founded by <strong className="text-gray-900 font-semibold">Chethan Gowda</strong> in Mysuru, CM Consultant was established to bridge the gap between complex financial metrics and practical business decisions for small and medium-sized enterprises.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              We specialize in providing actionable insight rather than generic theoretical advice. Whether your business requires a complete accounts overhaul, cost optimization to preserve margins, or strategic business planning, we work alongside you to deliver quantifiable results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <Target className="w-6 h-6 text-[#c9a84c] mb-2" />
                <h3 className="font-bold text-[#1a1a2e] text-sm">Strategic Focus</h3>
                <p className="text-xs text-gray-500 mt-1">Data-driven analysis aimed at maximizing business profitability and financial stability.</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <Shield className="w-6 h-6 text-[#c9a84c] mb-2" />
                <h3 className="font-bold text-[#1a1a2e] text-sm">Confidentiality & Rigor</h3>
                <p className="text-xs text-gray-500 mt-1">Strict adherence to professional integrity, data protection, and financial accuracy.</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1a1a2e] text-white p-8 sm:p-10 rounded-2xl border border-gray-800 shadow-xl space-y-6">
            <h3 className="text-xl font-bold text-[#c9a84c] border-b border-gray-800 pb-4">
              Business Information Profile
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Business Name</span>
                <span className="font-semibold text-white">CM Consultant</span>
              </div>

              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Founder & Principal</span>
                <span className="font-semibold text-white">Chethan Gowda</span>
              </div>

              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Headquarters</span>
                <span className="font-semibold text-white">Mysuru, Karnataka</span>
              </div>

              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Primary Services</span>
                <span className="font-semibold text-[#c9a84c]">Accounts & Cost Management</span>
              </div>

              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Delivery Mode</span>
                <span className="font-semibold text-white">In-Person & Online Advisory</span>
              </div>
            </div>

            <div className="pt-2 text-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center space-x-2 bg-[#c9a84c] text-[#1a1a2e] font-bold text-xs px-6 py-2.5 rounded-lg hover:bg-[#d4b85c] transition-colors"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Values & Principles */}
      <section className="bg-gray-50 py-16 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-extrabold text-[#1a1a2e]">
              Our Core Advisory Principles
            </h2>
            <p className="text-xs text-gray-500 mt-2">
              Every client interaction is guided by our three core pillars:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center mx-auto font-bold text-lg">
                1
              </div>
              <h3 className="font-bold text-[#1a1a2e] text-lg">INSIGHT</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Deep analytical evaluation of your accounts, balance sheets, and cost structure to reveal underlying opportunities and leaks.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center mx-auto font-bold text-lg">
                2
              </div>
              <h3 className="font-bold text-[#1a1a2e] text-lg">ACTION</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Formulating pragmatic, step-by-step action plans tailored for immediate execution without disrupting daily business operations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-gray-200 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center mx-auto font-bold text-lg">
                3
              </div>
              <h3 className="font-bold text-[#1a1a2e] text-lg">IMPACT</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Focusing strictly on tangible, measurable financial performance improvements, expense reduction, and enterprise value creation.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
