import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, User as UserIcon, LogOut, ChevronDown, Briefcase } from 'lucide-react';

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
    <header className="sticky top-0 z-50 bg-[#1a1a2e] text-white border-b border-[#16213e]/80 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Tagline */}
          <Link to="/" className="flex flex-col group">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded bg-[#c9a84c] flex items-center justify-center font-bold text-[#1a1a2e] text-xl shadow-inner group-hover:bg-[#d4b85c] transition-colors">
                CM
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white group-hover:text-[#c9a84c] transition-colors">
                CM CONSULTANT
              </span>
            </div>
            <span className="text-[10px] tracking-widest text-[#c9a84c] uppercase font-medium mt-0.5 pl-11">
              INSIGHT | ACTION | IMPACT
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-[#c9a84c] ${
                isActive('/') ? 'text-[#c9a84c] font-semibold' : 'text-gray-300'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors hover:text-[#c9a84c] ${
                isActive('/about') ? 'text-[#c9a84c] font-semibold' : 'text-gray-300'
              }`}
            >
              About
            </Link>
            <Link
              to="/services"
              className={`text-sm font-medium transition-colors hover:text-[#c9a84c] ${
                isActive('/services') ? 'text-[#c9a84c] font-semibold' : 'text-gray-300'
              }`}
            >
              Services
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors hover:text-[#c9a84c] ${
                isActive('/contact') ? 'text-[#c9a84c] font-semibold' : 'text-gray-300'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Buttons / User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 bg-[#16213e] hover:bg-[#1f2b47] px-4 py-2 rounded-lg border border-[#c9a84c]/30 text-sm font-medium transition-all"
                >
                  <div className="w-7 h-7 rounded-full bg-[#c9a84c] text-[#1a1a2e] flex items-center justify-center font-bold text-xs">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-gray-200">{user.name}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-[#16213e] rounded-xl shadow-2xl border border-gray-700 py-2 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <p className="text-xs text-gray-400">Signed in as</p>
                      <p className="text-sm font-semibold text-white truncate">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 bg-[#c9a84c]/20 text-[#c9a84c] text-[10px] rounded font-bold">
                        {user.role}
                      </span>
                    </div>

                    {user.role === 'ADMIN' ? (
                      <Link
                        to="/consultancy/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center px-4 py-2.5 text-sm text-gray-300 hover:bg-[#1f2b47] hover:text-[#c9a84c]"
                      >
                        <Briefcase className="w-4 h-4 mr-2" />
                        Admin Dashboard
                      </Link>
                    ) : (
                      <>
                        <Link
                          to="/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center px-4 py-2.5 text-sm text-gray-300 hover:bg-[#1f2b47] hover:text-[#c9a84c]"
                        >
                          <UserIcon className="w-4 h-4 mr-2" />
                          Client Dashboard
                        </Link>
                        <Link
                          to="/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center px-4 py-2.5 text-sm text-gray-300 hover:bg-[#1f2b47] hover:text-[#c9a84c]"
                        >
                          Profile
                        </Link>
                      </>
                    )}

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left flex items-center px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10"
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
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/book-consultation"
                  className="bg-[#c9a84c] hover:bg-[#d4b85c] text-[#1a1a2e] font-semibold px-5 py-2.5 rounded-lg text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                >
                  Get Consultation
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#16213e] border-b border-gray-700 px-4 pt-2 pb-6 space-y-3">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-gray-200 font-medium hover:text-[#c9a84c]"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-gray-200 font-medium hover:text-[#c9a84c]"
          >
            About
          </Link>
          <Link
            to="/services"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-gray-200 font-medium hover:text-[#c9a84c]"
          >
            Services
          </Link>
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-gray-200 font-medium hover:text-[#c9a84c]"
          >
            Contact
          </Link>

          <div className="pt-4 border-t border-gray-700 flex flex-col space-y-2">
            {user ? (
              <>
                <div className="px-2 py-1 text-xs text-gray-400">
                  Logged in as <span className="text-white font-medium">{user.name}</span>
                </div>
                {user.role === 'ADMIN' ? (
                  <Link
                    to="/consultancy/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center bg-[#c9a84c] text-[#1a1a2e] font-semibold py-2 rounded-lg text-sm"
                  >
                    Admin Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center bg-[#c9a84c] text-[#1a1a2e] font-semibold py-2 rounded-lg text-sm"
                  >
                    Client Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-center text-red-400 border border-red-500/30 py-2 rounded-lg text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center text-gray-200 border border-gray-600 py-2 rounded-lg text-sm font-medium"
                >
                  User Login
                </Link>
                <Link
                  to="/book-consultation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center bg-[#c9a84c] text-[#1a1a2e] font-semibold py-2 rounded-lg text-sm"
                >
                  Get Consultation
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
