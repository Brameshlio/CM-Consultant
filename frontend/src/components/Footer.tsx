import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1a1a2e] text-gray-300 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded bg-[#c9a84c] flex items-center justify-center font-bold text-[#1a1a2e] text-lg">
                CM
              </div>
              <span className="font-extrabold text-lg text-white tracking-wider">
                CM CONSULTANT
              </span>
            </div>
            <p className="text-xs text-[#c9a84c] font-semibold tracking-wider">
              INSIGHT | ACTION | IMPACT
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Professional accounts management, cost optimization, and strategic business advisory services tailored for growth-oriented enterprises.
            </p>
            <p className="text-xs text-gray-500 font-medium">
              Consultant: <span className="text-gray-300">Chethan Gowda</span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase border-b border-[#c9a84c]/30 pb-2 inline-block">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-[#c9a84c] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#c9a84c]" /> Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#c9a84c] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#c9a84c]" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#c9a84c] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#c9a84c]" /> Our Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#c9a84c] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#c9a84c]" /> Contact Us
                </Link>
              </li>
              <li>
                <Link to="/book-consultation" className="hover:text-[#c9a84c] transition-colors flex items-center">
                  <ArrowRight className="w-3 h-3 mr-2 text-[#c9a84c]" /> Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase border-b border-[#c9a84c]/30 pb-2 inline-block">
              Our Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="hover:text-[#c9a84c] transition-colors">Accounts Management</li>
              <li className="hover:text-[#c9a84c] transition-colors">Cost Management</li>
              <li className="hover:text-[#c9a84c] transition-colors">Online Consultancy</li>
              <li className="hover:text-[#c9a84c] transition-colors">Business Advisory</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase border-b border-[#c9a84c]/30 pb-2 inline-block">
              Get in Touch
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-[#c9a84c] mt-0.5 shrink-0" />
                <span>+91 89707 77866</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-[#c9a84c] mt-0.5 shrink-0" />
                <span className="break-all">cmconsultant28.gmail.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-[#c9a84c] mt-0.5 shrink-0" />
                <span>Mysuru, Karnataka, India</span>
              </li>
            </ul>

            <div className="mt-6">
              <Link
                to="/consultancy/login"
                className="text-xs text-gray-500 hover:text-[#c9a84c] transition-colors underline"
              >
                Consultancy Portal Login
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} CM Consultant. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Founded by Chethan Gowda | Digital Consultancy & Accounts Management
          </p>
        </div>
      </div>
    </footer>
  );
};
