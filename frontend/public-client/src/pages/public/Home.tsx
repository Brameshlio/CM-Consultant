import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  PieChart,
  Video,
  Building2,
  ChevronDown,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const Home: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'What services does CM Consultant provide?',
      a: 'CM Consultant specializes in Online Consultancy, Accounts Management, Cost Management, and strategic Business Advisory tailored for enterprises and growth-oriented businesses.',
    },
    {
      q: 'How can I book a consultation?',
      a: 'You can book a consultation by clicking the "Book Consultation" button, selecting your required service and preferred date/time slot, and submitting your details through our client portal.',
    },
    {
      q: 'Do you provide online consultations?',
      a: 'Yes, we conduct remote online advisory sessions via secure video conferencing, as well as in-person consultations in Mysuru.',
    },
    {
      q: 'How do I track my enquiry?',
      a: 'After registering or logging into your Client Dashboard, you can track the live status of all submitted enquiries under the "My Enquiries" section.',
    },
    {
      q: 'Can I reschedule my appointment?',
      a: 'Yes, you can request appointment rescheduling through your Client Portal or by contacting our team directly at 89707 77866.',
    },
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="bg-[#F7F5FF] pt-20 pb-24 border-b border-[#E7E5E7] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8 animate-fade-in">
              <div className="inline-flex items-center space-x-2 bg-[#EEE9FF] border border-[#6C4FF7]/20 px-4 py-1.5 rounded-full text-xs font-bold text-[#6C4FF7] tracking-wider uppercase">
                <Zap className="w-3.5 h-3.5" />
                <span>Professional Business Advisory</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#171717] tracking-tight leading-[1.1]">
                Business clarity. <br />
                <span className="text-[#6C4FF7]">Better decisions.</span> <br />
                Stronger growth.
              </h1>

              <p className="text-lg sm:text-xl text-[#5F5F6B] max-w-2xl leading-relaxed font-normal">
                Professional online consultancy for accounts, cost management and business advisory. Guided by consultant <strong className="text-[#171717]">Chethan Gowda</strong> in Mysuru.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/book-consultation"
                  className="w-full sm:w-auto bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold px-8 py-4 rounded-full text-base transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  to="/services"
                  className="w-full sm:w-auto bg-white hover:bg-[#F7F5FF] text-[#171717] border border-[#E7E5E7] font-semibold px-8 py-4 rounded-full text-base transition-all flex items-center justify-center"
                >
                  Explore Services
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-[#E7E5E7] flex flex-wrap gap-6 text-xs text-[#5F5F6B] font-semibold">
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#6C4FF7]" />
                  <span>Accounts Control</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#6C4FF7]" />
                  <span>Cost Optimization</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#6C4FF7]" />
                  <span>Strategic Advisory</span>
                </div>
              </div>
            </div>

            {/* Right Visual / Illustration Card */}
            <div className="lg:col-span-5 relative">
              <div className="bg-white p-8 rounded-[24px] border border-[#E7E5E7] shadow-xl space-y-6">
                <div className="flex items-center justify-between border-b border-[#E7E5E7] pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6C4FF7] text-white flex items-center justify-center font-bold text-base">
                      CM
                    </div>
                    <div>
                      <h4 className="font-bold text-[#171717] text-sm">CM Consultant</h4>
                      <span className="text-[10px] text-[#6C4FF7] font-bold uppercase">Financial Overview</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-[#EEE9FF] text-[#6C4FF7] rounded-full text-xs font-bold">
                    Active Advisory
                  </span>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#F7F5FF] p-4 rounded-2xl border border-[#EEE9FF]">
                    <span className="text-xs text-[#5F5F6B] font-medium">Core Focus</span>
                    <p className="text-base font-bold text-[#171717] mt-1">Cost Control</p>
                  </div>
                  <div className="bg-[#F7F5FF] p-4 rounded-2xl border border-[#EEE9FF]">
                    <span className="text-xs text-[#5F5F6B] font-medium">Location</span>
                    <p className="text-base font-bold text-[#171717] mt-1">Mysuru</p>
                  </div>
                </div>

                <div className="bg-[#17152A] text-white p-5 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400 font-medium">Principal Consultant</span>
                    <TrendingUp className="w-4 h-4 text-[#A994FF]" />
                  </div>
                  <p className="text-lg font-bold text-white">Chethan Gowda</p>
                  <p className="text-xs text-gray-300">Direct Online & In-Person Advisory</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold text-[#6C4FF7] uppercase tracking-widest">
            THE CM CONSULTANT METHOD
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717]">
            Transforming Complex Accounts into Actionable Growth Strategies
          </h2>
          <p className="text-[#5F5F6B] text-base leading-relaxed">
            CM Consultant provides structured online consultancy, accounts management, and cost optimization designed to replace manual guesswork with professional digital oversight.
          </p>
        </div>
      </section>

      {/* 3. OUR EXPERTISE (SERVICES) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-[#6C4FF7] uppercase tracking-widest">
            SOLUTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717]">
            Our Expertise
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 01 */}
          <div className="oyster-card p-8 flex flex-col justify-between group">
            <div className="space-y-4">
              <span className="text-2xl font-black text-[#6C4FF7] opacity-60">01</span>
              <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center">
                <Video className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#171717]">Online Consultancy</h3>
              <p className="text-sm text-[#5F5F6B] leading-relaxed">
                Flexible remote advisory sessions delivering real-time strategic counsel tailored to your immediate business challenges.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E7E5E7] flex items-center justify-between">
              <Link to="/services" className="text-xs font-bold text-[#6C4FF7] flex items-center group-hover:translate-x-1 transition-transform">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>

          {/* Card 02 */}
          <div className="oyster-card p-8 flex flex-col justify-between group">
            <div className="space-y-4">
              <span className="text-2xl font-black text-[#6C4FF7] opacity-60">02</span>
              <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#171717]">Accounts Management</h3>
              <p className="text-sm text-[#5F5F6B] leading-relaxed">
                Full-spectrum bookkeeping, account reconciliation, financial statement preparation, and ledger maintenance.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E7E5E7] flex items-center justify-between">
              <Link to="/services" className="text-xs font-bold text-[#6C4FF7] flex items-center group-hover:translate-x-1 transition-transform">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>

          {/* Card 03 */}
          <div className="oyster-card p-8 flex flex-col justify-between group">
            <div className="space-y-4">
              <span className="text-2xl font-black text-[#6C4FF7] opacity-60">03</span>
              <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center">
                <PieChart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#171717]">Cost Management</h3>
              <p className="text-sm text-[#5F5F6B] leading-relaxed">
                In-depth operational cost structure analysis, budget modeling, variance tracking, and expense optimization strategies.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E7E5E7] flex items-center justify-between">
              <Link to="/services" className="text-xs font-bold text-[#6C4FF7] flex items-center group-hover:translate-x-1 transition-transform">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>

          {/* Card 04 */}
          <div className="oyster-card p-8 flex flex-col justify-between group">
            <div className="space-y-4">
              <span className="text-2xl font-black text-[#6C4FF7] opacity-60">04</span>
              <div className="w-12 h-12 rounded-2xl bg-[#EEE9FF] text-[#6C4FF7] flex items-center justify-center">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#171717]">Business Advisory</h3>
              <p className="text-sm text-[#5F5F6B] leading-relaxed">
                End-to-end operational reviews, regulatory compliance assistance, and customized business planning.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E7E5E7] flex items-center justify-between">
              <Link to="/services" className="text-xs font-bold text-[#6C4FF7] flex items-center group-hover:translate-x-1 transition-transform">
                Learn More <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 4. DARK PREMIUM SECTION */}
      <section className="bg-[#17152A] text-white py-20 rounded-[32px] max-w-7xl mx-auto px-6 sm:px-12 relative overflow-hidden">
        <div className="max-w-3xl space-y-6 relative z-10">
          <span className="text-xs font-bold text-[#A994FF] uppercase tracking-widest">
            FINANCIAL INTELLIGENCE
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
            Your numbers tell a story. <br />
            <span className="text-[#A994FF]">We help you understand it.</span>
          </h2>
          <p className="text-gray-300 text-base leading-relaxed">
            Gain clear visibility into your operational margins, control unnecessary expenses, and make confident business choices.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold px-8 py-4 rounded-full text-sm transition-all shadow-lg"
            >
              <span>Talk to Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-[#6C4FF7] uppercase tracking-widest">
            PROCESS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717]">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Step 01 */}
          <div className="bg-[#F7F5FF] p-8 rounded-[20px] border border-[#EEE9FF] space-y-4">
            <span className="text-3xl font-black text-[#6C4FF7]">01</span>
            <h3 className="font-bold text-[#171717] text-lg">Tell us what you need</h3>
            <p className="text-xs text-[#5F5F6B] leading-relaxed">
              Register your account and submit an initial consultation enquiry outlining your business requirements.
            </p>
          </div>

          {/* Step 02 */}
          <div className="bg-[#F7F5FF] p-8 rounded-[20px] border border-[#EEE9FF] space-y-4">
            <span className="text-3xl font-black text-[#6C4FF7]">02</span>
            <h3 className="font-bold text-[#171717] text-lg">Discuss your requirements</h3>
            <p className="text-xs text-[#5F5F6B] leading-relaxed">
              Consultant Chethan Gowda reviews your inquiry and connects to clarify core objectives and timelines.
            </p>
          </div>

          {/* Step 03 */}
          <div className="bg-[#F7F5FF] p-8 rounded-[20px] border border-[#EEE9FF] space-y-4">
            <span className="text-3xl font-black text-[#6C4FF7]">03</span>
            <h3 className="font-bold text-[#171717] text-lg">Schedule your consultation</h3>
            <p className="text-xs text-[#5F5F6B] leading-relaxed">
              Confirm your online or in-person session time and receive direct calendar invites in your portal.
            </p>
          </div>

          {/* Step 04 */}
          <div className="bg-[#F7F5FF] p-8 rounded-[20px] border border-[#EEE9FF] space-y-4">
            <span className="text-3xl font-black text-[#6C4FF7]">04</span>
            <h3 className="font-bold text-[#171717] text-lg">Get clarity and action</h3>
            <p className="text-xs text-[#5F5F6B] leading-relaxed">
              Receive structured recommendations, financial action plans, and continuous advisory support.
            </p>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-[#6C4FF7] uppercase tracking-widest">
            QUESTIONS & ANSWERS
          </span>
          <h2 className="text-3xl font-extrabold text-[#171717]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-[#E7E5E7] rounded-2xl overflow-hidden bg-white transition-all"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-left p-6 font-bold text-[#171717] text-base flex justify-between items-center focus:outline-none"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#6C4FF7] transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === index && (
                <div className="px-6 pb-6 text-sm text-[#5F5F6B] leading-relaxed border-t border-[#E7E5E7] pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F7F5FF] rounded-[32px] p-12 sm:p-16 text-center space-y-6 border border-[#EEE9FF]">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#171717]">
            Ready for Strategic Accounts & Cost Management?
          </h2>
          <p className="text-[#5F5F6B] text-base max-w-xl mx-auto">
            Book your consultation today and take control of your financial clarity.
          </p>
          <div>
            <Link
              to="/book-consultation"
              className="inline-flex items-center space-x-2 bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-bold px-8 py-4 rounded-full text-base transition-all shadow-md"
            >
              <span>Schedule Consultation Now</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
