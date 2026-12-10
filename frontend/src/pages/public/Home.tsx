import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, PieChart, Video, ShieldAlert, CheckCircle, PhoneCall, Building2 } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-20 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-b from-[#1a1a2e] via-[#16213e] to-[#1a1a2e] text-white py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle decorative background elements */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c9a84c_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#c9a84c]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8 animate-fade-in">
          
          <div className="inline-flex items-center space-x-2 bg-[#c9a84c]/10 border border-[#c9a84c]/30 px-4 py-1.5 rounded-full text-xs font-semibold text-[#c9a84c] uppercase tracking-widest">
            <span>CM CONSULTANT</span>
            <span>•</span>
            <span>MYSURU</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white">
            Strategic Financial Clarity & <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c9a84c] to-[#f3e5ab]">
              Cost Management Advisory
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
            Empowering enterprises and businesses with structured accounts management, strategic cost control, and actionable advisory. Guided by consultant <strong className="text-white font-semibold">Chethan Gowda</strong>.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/book-consultation"
              className="w-full sm:w-auto bg-[#c9a84c] hover:bg-[#d4b85c] text-[#1a1a2e] font-bold px-8 py-4 rounded-xl text-sm transition-all shadow-xl hover:shadow-[#c9a84c]/20 hover:-translate-y-1 flex items-center justify-center space-x-2"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="w-full sm:w-auto bg-[#16213e] hover:bg-[#1f2b47] text-gray-200 border border-gray-700 font-semibold px-8 py-4 rounded-xl text-sm transition-all flex items-center justify-center"
            >
              Explore Services
            </Link>
          </div>

          <div className="pt-8 border-t border-gray-800/80 max-w-xl mx-auto flex justify-around text-xs text-gray-400">
            <div className="flex items-center space-x-1.5">
              <CheckCircle className="w-4 h-4 text-[#c9a84c]" />
              <span>Accounts Management</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle className="w-4 h-4 text-[#c9a84c]" />
              <span>Cost Management</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle className="w-4 h-4 text-[#c9a84c]" />
              <span>Online Advisory</span>
            </div>
          </div>

        </div>
      </section>

      {/* CORE SERVICES OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#c9a84c]">
            SPECIALIZED ADVISORY
          </h2>
          <h3 className="text-3xl font-extrabold text-[#1a1a2e]">
            Our Core Consultancy Solutions
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm">
            Targeted business and financial advisory solutions designed to bring order, efficiency, and growth to your operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center mb-6 group-hover:bg-[#c9a84c] group-hover:text-[#1a1a2e] transition-colors">
              <Calculator className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-[#1a1a2e] mb-3">Accounts Management</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Full-spectrum bookkeeping, account reconciliation, financial statement preparation, and ledger maintenance.
            </p>
            <Link to="/services" className="text-xs font-bold text-[#c9a84c] group-hover:text-[#1a1a2e] flex items-center">
              Learn More <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center mb-6 group-hover:bg-[#c9a84c] group-hover:text-[#1a1a2e] transition-colors">
              <PieChart className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-[#1a1a2e] mb-3">Cost Management</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              In-depth operational cost structure analysis, budget modeling, variance tracking, and expense optimization strategies.
            </p>
            <Link to="/services" className="text-xs font-bold text-[#c9a84c] group-hover:text-[#1a1a2e] flex items-center">
              Learn More <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center mb-6 group-hover:bg-[#c9a84c] group-hover:text-[#1a1a2e] transition-colors">
              <Video className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-[#1a1a2e] mb-3">Online Consultancy</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Flexible remote advisory sessions delivering real-time strategic counsel tailored to your immediate business challenges.
            </p>
            <Link to="/services" className="text-xs font-bold text-[#c9a84c] group-hover:text-[#1a1a2e] flex items-center">
              Learn More <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
            <div className="w-12 h-12 rounded-xl bg-[#1a1a2e] text-[#c9a84c] flex items-center justify-center mb-6 group-hover:bg-[#c9a84c] group-hover:text-[#1a1a2e] transition-colors">
              <Building2 className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold text-[#1a1a2e] mb-3">Business Advisory</h4>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              End-to-end operational reviews, regulatory compliance assistance, and customized business planning.
            </p>
            <Link to="/services" className="text-xs font-bold text-[#c9a84c] group-hover:text-[#1a1a2e] flex items-center">
              Learn More <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

        </div>
      </section>

      {/* WHY CHOOSE CM CONSULTANT */}
      <section className="bg-gray-50 py-16 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold text-[#c9a84c] tracking-widest uppercase">
                OUR METHODOLOGY
              </span>
              <h2 className="text-3xl font-extrabold text-[#1a1a2e] leading-snug">
                Data-Driven Guidance with Personal Commitment
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                At CM Consultant, we believe that sound business decisions stem from transparent accounts and rigorous cost evaluation. We partner with business owners to identify operational bottlenecks, streamline financial workflows, and unlock sustainable profit margins.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-[#c9a84c]/20 text-[#c9a84c] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Tailored Business Solutions</h4>
                    <p className="text-xs text-gray-500">Every engagement is customized to address your specific industry and financial structure.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-[#c9a84c]/20 text-[#c9a84c] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">End-to-End Tracking</h4>
                    <p className="text-xs text-gray-500">Track all your enquiries and scheduled sessions directly through our dedicated client portal.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 rounded-full bg-[#c9a84c]/20 text-[#c9a84c] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Transparent & Direct Communication</h4>
                    <p className="text-xs text-gray-500">Direct consultation with Chethan Gowda ensuring clear, non-jargon recommendations.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2 bg-[#1a1a2e] text-white hover:bg-[#16213e] font-semibold px-6 py-3 rounded-lg text-sm transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#c9a84c]" />
                  <span>Connect with Us Today</span>
                </Link>
              </div>
            </div>

            <div className="bg-[#1a1a2e] text-white p-8 sm:p-10 rounded-2xl shadow-2xl relative border border-gray-800">
              <div className="space-y-6">
                <div className="border-b border-gray-800 pb-6">
                  <h3 className="text-xl font-bold text-[#c9a84c]">CM CONSULTANT</h3>
                  <p className="text-xs text-gray-400 mt-1">Based in Mysuru, Karnataka</p>
                </div>

                <div className="space-y-4 text-sm text-gray-300">
                  <div className="flex justify-between py-2 border-b border-gray-800/60">
                    <span className="text-gray-400">Lead Consultant</span>
                    <span className="font-semibold text-white">Chethan Gowda</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-800/60">
                    <span className="text-gray-400">Core Expertise</span>
                    <span className="font-semibold text-white">Accounts & Cost Advisory</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-800/60">
                    <span className="text-gray-400">Contact Number</span>
                    <span className="font-semibold text-[#c9a84c]">+91 89707 77866</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-800/60">
                    <span className="text-gray-400">Official Email</span>
                    <span className="font-semibold text-white">cmconsultant28.gmail.com</span>
                  </div>
                </div>

                <div className="pt-4 bg-[#16213e] p-4 rounded-xl border border-gray-700/80 text-center">
                  <p className="text-xs text-gray-300">
                    Ready to streamline your business accounts or analyze your operational costs?
                  </p>
                  <Link
                    to="/book-consultation"
                    className="inline-block mt-3 bg-[#c9a84c] text-[#1a1a2e] font-bold text-xs px-5 py-2 rounded-lg hover:bg-[#d4b85c] transition-colors"
                  >
                    Request Consultation
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] text-white rounded-3xl p-10 sm:p-14 text-center space-y-6 shadow-2xl border border-gray-800 relative overflow-hidden">
          <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-[#c9a84c]/10 rounded-full blur-2xl" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
            Schedule Your Strategic Consultation Today
          </h2>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-300">
            Submit your enquiry online and track your appointment status seamlessly through our client portal.
          </p>
          <div>
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 bg-[#c9a84c] hover:bg-[#d4b85c] text-[#1a1a2e] font-bold px-8 py-3.5 rounded-xl text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              <span>Get Started Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
