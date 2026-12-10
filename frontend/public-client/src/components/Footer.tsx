import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#17152A] text-gray-300 pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#6C4FF7] flex items-center justify-center font-black text-white text-xl">
                CM
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                CM CONSULTANT
              </span>
            </div>
            <p className="text-xs text-[#A994FF] font-bold tracking-widest uppercase">
              INSIGHT | ACTION | IMPACT
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Professional online consultancy for accounts management, cost optimization, and strategic business advisory based in Mysuru.
            </p>
          </div>

          {/* Core Offerings */}
          <div>
            <h4 className="text-white font-bold mb-4 text-xs tracking-widest uppercase border-b border-gray-800 pb-2 inline-block">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>Accounts Management</li>
              <li>Cost Management</li>
              <li>Online Consultancy</li>
              <li>Business Advisory</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-xs tracking-widest uppercase border-b border-gray-800 pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-[#A994FF] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#6C4FF7]" /> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#A994FF] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#6C4FF7]" /> About
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#A994FF] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#6C4FF7]" /> Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#A994FF] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#6C4FF7]" /> Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div>
            <h4 className="text-white font-bold mb-4 text-xs tracking-widest uppercase border-b border-gray-800 pb-2 inline-block">
              Contact Us
            </h4>
            <ul className="space-y-3.5 text-sm text-gray-400">
              <li className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-[#6C4FF7] shrink-0" />
                <span>Mysuru, Karnataka</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#6C4FF7] shrink-0" />
                <span>89707 77866</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#6C4FF7] shrink-0" />
                <span className="break-all">cmconsultant28.gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} CM Consultant. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Chethan Gowda | Digital Accounts & Cost Advisory
          </p>
        </div>
      </div>
    </footer>
  );
};
