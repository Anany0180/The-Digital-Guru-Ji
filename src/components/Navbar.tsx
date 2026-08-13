import React, { useState, useEffect } from 'react';
import { User, Booking } from '../types';
import { Menu, X, User as UserIcon, Calendar, LogOut, ChevronDown, Sparkles, Phone, Mail, MessageSquare } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenConsultation: () => void;
  onOpenAuth: () => void;
  onOpenBookings: () => void;
  onOpenPrivacyPolicy?: () => void;
  onOpenLeadsInbox?: () => void;
  currentUser: User;
  userBookings: Booking[];
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenConsultation,
  onOpenAuth,
  onOpenBookings,
  onOpenPrivacyPolicy,
  onOpenLeadsInbox,
  currentUser,
  userBookings,
  onLogout
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'About Us', id: 'about' },
    { label: 'Blog', id: 'blog' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Contact Us', id: 'contact' },
    { label: 'Privacy Policy', id: 'privacy' }
  ];

  const handleNavClick = (id: string) => {
    if (id === 'privacy' && onOpenPrivacyPolicy) {
      onOpenPrivacyPolicy();
    } else {
      onNavigate(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-md border-b border-neutral-800 shadow-2xl py-2'
          : 'bg-black/85 backdrop-blur-md border-b border-neutral-800/80 py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 text-left group focus:outline-none"
            id="brand-logo-btn"
          >
            <div className="flex items-center space-x-3 py-1 group-hover:opacity-90 transition-opacity">
              <div className="flex flex-col text-left">
                <span className="text-lg sm:text-xl font-black tracking-tight text-white leading-none">
                  The Digital <span className="text-neutral-400">GuruJi</span>
                </span>
                <span className="text-[10px] text-neutral-400 tracking-wider font-mono uppercase mt-1">
                  Growth & Marketing Agency
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-link-${item.id}`}
                  className={`text-sm font-medium px-3 py-1.5 rounded-md transition-all duration-200 relative ${
                    isActive
                      ? 'text-white bg-neutral-900 border border-white/40 font-semibold'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-900/50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-0.5 bg-white rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Leads Inbox Button for Agency Owner */}
            {onOpenLeadsInbox && (
              <button
                onClick={onOpenLeadsInbox}
                id="header-cta-leads-inbox"
                className="px-3 py-2 text-xs font-semibold text-neutral-200 bg-neutral-900 border border-neutral-700 hover:border-neutral-500 hover:text-white rounded-md transition-all flex items-center space-x-1.5"
                title="View Website Contact Leads"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-400" />
                <span>Leads Inbox</span>
              </button>
            )}

            {/* Book Free Demo Consultation Button */}
            <button
              onClick={onOpenConsultation}
              id="header-cta-book-demo"
              className="relative inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-bold text-black bg-white hover:bg-neutral-200 active:scale-95 rounded-md shadow-md transition-all duration-200 cursor-pointer overflow-hidden group"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-black group-hover:rotate-12 transition-transform" />
              <span>Book Free Demo</span>
            </button>

            {/* Auth / Profile Area */}
            {currentUser.isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  id="user-profile-dropdown-btn"
                  className="flex items-center space-x-2 px-3 py-1.5 rounded-md bg-neutral-900 border border-neutral-700 hover:border-neutral-500 text-white text-xs font-medium transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-white text-black font-bold flex items-center justify-center text-xs">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[100px] truncate">{currentUser.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
                </button>

                {/* Dropdown menu */}
                {profileDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-52 bg-neutral-900 border border-neutral-700 rounded-lg shadow-2xl py-2 z-50 text-xs text-neutral-200"
                    onMouseLeave={() => setProfileDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-neutral-800">
                      <p className="font-semibold text-white">{currentUser.name}</p>
                      <p className="text-[11px] text-neutral-400 truncate">{currentUser.email}</p>
                    </div>

                    <button
                      onClick={() => {
                        onOpenBookings();
                        setProfileDropdownOpen(false);
                      }}
                      id="dropdown-my-bookings"
                      className="w-full text-left px-4 py-2.5 hover:bg-neutral-800 flex items-center justify-between text-neutral-300 hover:text-white"
                    >
                      <span className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-2 text-white" />
                        My Bookings
                      </span>
                      {userBookings.length > 0 && (
                        <span className="bg-white text-black font-bold px-1.5 py-0.5 rounded-full text-[10px]">
                          {userBookings.length}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        onOpenBookings();
                        setProfileDropdownOpen(false);
                      }}
                      id="dropdown-my-profile"
                      className="w-full text-left px-4 py-2 hover:bg-neutral-800 flex items-center text-neutral-300 hover:text-white"
                    >
                      <UserIcon className="w-3.5 h-3.5 mr-2 text-neutral-400" />
                      Account Settings
                    </button>

                    <div className="border-t border-neutral-800 mt-1 pt-1">
                      <button
                        onClick={() => {
                          onLogout();
                          setProfileDropdownOpen(false);
                        }}
                        id="dropdown-logout"
                        className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-neutral-300 hover:text-white flex items-center"
                      >
                        <LogOut className="w-3.5 h-3.5 mr-2" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                id="nav-signin-btn"
                className="px-3.5 py-2 rounded-md border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold transition-all"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={onOpenConsultation}
              id="mobile-nav-cta-mini"
              className="px-2.5 py-1.5 text-xs font-bold text-black bg-white rounded-md shadow hover:bg-neutral-200"
            >
              Book Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="p-2 rounded-md text-neutral-300 hover:text-white hover:bg-neutral-900 border border-neutral-800 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-down Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-neutral-950 border-b border-neutral-800 px-4 pt-3 pb-6 space-y-3 mt-2 shadow-2xl animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-neutral-800">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                id={`mobile-nav-link-${item.id}`}
                className={`text-left px-3 py-2 rounded-md text-xs font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-white text-black font-bold'
                    : 'text-neutral-300 hover:bg-neutral-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col space-y-2">
            {currentUser.isLoggedIn ? (
              <div className="p-3 bg-neutral-900 rounded-md border border-neutral-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{currentUser.name}</p>
                  <p className="text-[10px] text-neutral-400">{currentUser.email}</p>
                </div>
                <div className="flex space-x-1">
                  <button
                    onClick={() => {
                      onOpenBookings();
                      setMobileMenuOpen(false);
                    }}
                    id="mobile-view-bookings-btn"
                    className="p-2 bg-white text-black font-bold rounded text-xs"
                  >
                    Bookings ({userBookings.length})
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    id="mobile-logout-btn"
                    className="p-2 bg-neutral-800 rounded text-xs text-neutral-300 hover:text-white"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                id="mobile-signin-btn"
                className="w-full text-center py-2 bg-neutral-900 border border-neutral-700 text-white text-xs font-bold rounded-md"
              >
                Sign In / Register Account
              </button>
            )}

            {onOpenLeadsInbox && (
              <button
                onClick={() => {
                  onOpenLeadsInbox();
                  setMobileMenuOpen(false);
                }}
                id="mobile-leads-inbox-btn"
                className="w-full text-center py-2 bg-neutral-900 border border-neutral-700 text-neutral-200 text-xs font-semibold rounded-md flex items-center justify-center space-x-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Agency Leads Inbox</span>
              </button>
            )}

            <button
              onClick={() => {
                onOpenConsultation();
                setMobileMenuOpen(false);
              }}
              id="mobile-consultation-btn"
              className="w-full text-center py-2.5 bg-white text-black font-bold text-xs rounded-md shadow-lg hover:bg-neutral-200"
            >
              Book Free Demo Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
