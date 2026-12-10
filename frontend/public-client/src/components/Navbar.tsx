import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User as UserIcon, LogOut, ChevronDown, ArrowRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#E7E5E7] h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-between items-center">
        
        {/* LEFT: Branding & Tagline */}
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-[#6C4FF7] flex items-center justify-center font-black text-white text-xl shadow-md group-hover:bg-[#5a3ee3] transition-colors">
            CM
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight text-[#171717]">
              CM CONSULTANT
            </span>
            <span className="text-[9px] tracking-widest text-[#6C4FF7] uppercase font-bold">
              INSIGHT | ACTION | IMPACT
            </span>
          </div>
        </Link>

        {/* CENTER: Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-[#6C4FF7] ${
              isActive('/') ? 'text-[#6C4FF7] font-semibold' : 'text-[#5F5F6B]'
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`text-sm font-medium transition-colors hover:text-[#6C4FF7] ${
              isActive('/about') ? 'text-[#6C4FF7] font-semibold' : 'text-[#5F5F6B]'
            }`}
          >
            About
          </Link>
          <Link
            to="/services"
            className={`text-sm font-medium transition-colors hover:text-[#6C4FF7] ${
              isActive('/services') ? 'text-[#6C4FF7] font-semibold' : 'text-[#5F5F6B]'
            }`}
          >
            Services
          </Link>
          <a
            href="/#how-it-works"
            className="text-sm font-medium text-[#5F5F6B] hover:text-[#6C4FF7] transition-colors"
          >
            How It Works
          </a>
          <Link
            to="/contact"
            className={`text-sm font-medium transition-colors hover:text-[#6C4FF7] ${
              isActive('/contact') ? 'text-[#6C4FF7] font-semibold' : 'text-[#5F5F6B]'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* RIGHT: Actions */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2 bg-[#F7F5FF] hover:bg-[#EEE9FF] px-4 py-2 rounded-full border border-[#EEE9FF] text-sm font-semibold text-[#171717] transition-all"
              >
                <div className="w-7 h-7 rounded-full bg-[#6C4FF7] text-white flex items-center justify-center font-bold text-xs">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span>{user.name}</span>
                <ChevronDown className="w-4 h-4 text-[#5F5F6B]" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#E7E5E7] py-2 z-50">
                  <div className="px-4 py-2 border-b border-[#E7E5E7]">
                    <p className="text-xs text-[#5F5F6B]">Signed in as</p>
                    <p className="text-sm font-bold text-[#171717] truncate">{user.email}</p>
                  </div>

                  <Link
                    to="/dashboard"
                    onClick={() => setUserDropdownOpen(false)}
                    className="flex items-center px-4 py-2.5 text-sm text-[#171717] hover:bg-[#F7F5FF] hover:text-[#6C4FF7] font-medium"
                  >
                    <UserIcon className="w-4 h-4 mr-2" />
                    Client Dashboard
                  </Link>

                  <button
                    onClick={() => {
                      setUserDropdownOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 font-medium"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="px-4 py-2.5 text-sm font-semibold text-[#171717] hover:text-[#6C4FF7] transition-colors"
              >
                Login
              </Link>
              <Link
                to="/book-consultation"
                className="bg-[#6C4FF7] hover:bg-[#5a3ee3] text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center space-x-1.5"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#171717] p-2"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E7E5E7] px-4 pt-3 pb-6 space-y-3 absolute top-20 left-0 right-0 shadow-xl z-50">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-[#171717]"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-[#171717]"
          >
            About
          </Link>
          <Link
            to="/services"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-[#171717]"
          >
            Services
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-[#171717]"
          >
            Contact
          </Link>

          <div className="pt-3 border-t border-[#E7E5E7] flex flex-col space-y-2">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center bg-[#6C4FF7] text-white font-semibold py-2.5 rounded-full text-sm"
                >
                  Client Dashboard
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-center text-red-600 border border-red-200 py-2.5 rounded-full text-sm font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center text-[#171717] border border-[#E7E5E7] py-2.5 rounded-full text-sm font-semibold"
                >
                  Login
                </Link>
                <Link
                  to="/book-consultation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center bg-[#6C4FF7] text-white font-semibold py-2.5 rounded-full text-sm"
                >
                  Book Consultation
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
