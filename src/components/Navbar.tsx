import React, { useState } from 'react';
import { Menu, X, Ticket, ShieldAlert, LogOut } from 'lucide-react';
import { User } from '../db';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  user: User | null;
  onSignOut: () => void;
  lang: 'en' | 'mr';
  onLanguageChange: (lang: 'en' | 'mr') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, user, onSignOut, lang, onLanguageChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navLinks = [
    { label: lang === 'mr' ? 'मुख्यपृष्ठ' : 'Home', id: 'home' },
    { label: lang === 'mr' ? 'ड्रॉ शोधा' : 'Browse Draws', id: 'lotteries' },
    { label: lang === 'mr' ? 'ड्रॉ निकाल' : 'Draw Results', id: 'results' },
    { label: lang === 'mr' ? 'विजेते' : 'Winners', id: 'winners' },
    { label: lang === 'mr' ? 'माझी तिकिटे' : 'My Tickets', id: 'tickets' },
  ];

  return (
    <nav className="nav bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm transition-all" id="app-navbar">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo brand mark */}
          <a
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className="nav-brand flex items-center gap-3 cursor-pointer group"
          >
            <div className="nav-mark w-10 h-10 bg-indigo-900 rounded-xl flex items-center justify-center shrink-0 border border-indigo-950/20 group-hover:scale-105 transition-transform" aria-hidden="true">
              <svg viewBox="0 0 52 52" fill="none" className="w-5.5 h-5.5">
                <circle cx="26" cy="26" r="24" fill="#083D56" />
                <text x="26" y="33" fontFamily="Georgia, serif" fontSize="23" fontWeight="700" fill="#F5A623" textAnchor="middle">S</text>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 font-black tracking-tight leading-tight text-lg">
                {lang === 'mr' ? 'शाह लॉटरी' : 'Shah Lottery'}
              </span>
              <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest leading-none">
                {lang === 'mr' ? 'नशीब आणि विश्वास' : 'Luck Meets Trust'}
              </span>
            </div>
          </a>

          {/* Desktop Nav links */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 font-bold'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2">
            {/* User Profile dropdown */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2.5 p-1 rounded-full hover:bg-slate-100 text-left transition-all cursor-pointer"
                  id="user-profile-menu-button"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-slate-200 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="hidden lg:block text-slate-700 text-xs pr-1.5 font-bold">
                    {user.name.split(' ')[0]}
                  </div>
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2.5 w-56 rounded-xl border border-slate-200 bg-white p-2.5 shadow-xl ring-1 ring-black/5 animate-fade-up z-50">
                    <div className="px-3.5 py-2.5 border-b border-slate-100">
                      <div className="text-xs font-bold text-slate-800">{user.name}</div>
                      <div className="text-[10px] text-slate-500 truncate mt-0.5">{user.email}</div>
                    </div>
                    <div className="p-1 space-y-0.5">
                      <button
                        onClick={() => { onNavigate('tickets'); setDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-700 hover:bg-slate-100 font-medium transition-colors flex items-center gap-2 cursor-pointer"
                      >
                        <Ticket className="w-4 h-4 text-indigo-500" />
                        {lang === 'mr' ? 'माझी तिकिटे इतिहास' : 'My Tickets History'}
                      </button>
                      
                      <button
                        onClick={() => { onNavigate('admin'); setDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs hover:bg-amber-50 font-bold text-amber-600 transition-colors flex items-center gap-2 cursor-pointer"
                      >
                        <ShieldAlert className="w-4 h-4" />
                        {lang === 'mr' ? 'अॅडमिन डॅशबोर्ड' : 'Admin Dashboard'}
                      </button>
                      
                      <button
                        onClick={() => { onSignOut(); setDropdownOpen(false); }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs text-rose-600 hover:bg-rose-50 font-medium transition-colors flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        {lang === 'mr' ? 'साइन आउट' : 'Sign Out'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-sm"
              >
                {lang === 'mr' ? 'साइन इन' : 'Sign In'}
              </button>
            )}

            {/* Language Selection Toggle */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-indigo-600 text-white shadow-sm font-bold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => onLanguageChange('mr')}
                className={`px-2.5 py-1 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                  lang === 'mr'
                    ? 'bg-indigo-600 text-white shadow-sm font-bold'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                मराठी
              </button>
            </div>

            {/* Quick dashboard entry */}
            <button
              onClick={() => onNavigate('admin')}
              className="px-3 py-2 border border-dashed border-amber-300 hover:border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Inspect simulated backend Admin controls"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              {lang === 'mr' ? 'अॅडमिन' : 'Admin'}
            </button>
          </div>

          {/* Hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
            aria-label="Toggle navigation drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white p-4 space-y-3 shadow-lg">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => { onNavigate(link.id); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer block ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 font-bold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* User Profile options for Mobile */}
          <div className="border-t border-slate-100 pt-3 space-y-2">
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-4 py-2">
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full border border-slate-200 object-cover"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-800">{user.name}</div>
                    <div className="text-[10px] text-slate-500">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => { onNavigate('tickets'); setMobileMenuOpen(false); }}
                  className="w-full text-left px-4 py-2 text-xs text-slate-600 hover:bg-slate-50 font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <Ticket className="w-4 h-4 text-indigo-500" />
                  {lang === 'mr' ? 'माझी तिकिटे' : 'My Tickets'}
                </button>
                <button
                  onClick={() => { onNavigate('admin'); setMobileMenuOpen(false); }}
                  className="w-full text-left px-4 py-2 text-xs text-amber-700 hover:bg-amber-50 font-bold flex items-center gap-2 cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4" />
                  {lang === 'mr' ? 'अॅडमिन डॅशबोर्ड' : 'Admin Dashboard'}
                </button>
                <button
                  onClick={() => { onSignOut(); setMobileMenuOpen(false); }}
                  className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 font-semibold flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  {lang === 'mr' ? 'साइन आउट' : 'Sign Out'}
                </button>
              </div>
            ) : (
              <button
                onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }}
                className="w-full text-center py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-xs cursor-pointer shadow-sm"
              >
                {lang === 'mr' ? 'साइन इन' : 'Sign In'}
              </button>
            )}

            {/* Language Switcher in Mobile Drawer */}
            <div className="flex justify-center bg-slate-100 p-1 rounded-xl border border-slate-200 mt-2">
              <button
                onClick={() => { onLanguageChange('en'); setMobileMenuOpen(false); }}
                className={`flex-1 text-center py-1 text-xs font-black rounded-lg transition-all cursor-pointer ${lang === 'en' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-600'}`}
              >
                English
              </button>
              <button
                onClick={() => { onLanguageChange('mr'); setMobileMenuOpen(false); }}
                className={`flex-1 text-center py-1 text-xs font-black rounded-lg transition-all cursor-pointer ${lang === 'mr' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-600'}`}
              >
                मराठी
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
