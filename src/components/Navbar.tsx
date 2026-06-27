import React, { useState } from 'react';
import { Menu, X, Globe, Phone, Mail, MapPin } from 'lucide-react';
import { NAV_ITEMS } from '../data';

interface NavbarProps {
  currentLanguage: 'en' | 'ta';
  setLanguage: (lang: 'en' | 'ta') => void;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({
  currentLanguage,
  setLanguage,
  activeSection,
  setActiveSection,
  onNavigate
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50 shadow-xs">
      {/* Top Bar for Government Context */}
      <div className="w-full bg-brand-primary text-white text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium">Government of Tamil Nadu Initiative | தமிழ்நாடு அரசு முன்முயற்சி</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] opacity-90">
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-sky-300" /> +91 461 2340600
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-sky-300" /> collrtut@nic.in
            </span>
          </div>
        </div>
      </div>

      {/* Main Header - Brand Block Middle-Aligned */}
      <div className="w-full bg-linear-to-b from-gray-50 to-white py-6 px-4">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center justify-center">
          {/* Emblem Row */}
          <div className="flex items-center justify-center gap-4 mb-4">
            {/* Tamil Nadu State Emblem SVG representation */}
            <div className="w-14 h-14 bg-brand-primary/10 rounded-full flex items-center justify-center border border-brand-primary/20 p-2">
              <svg viewBox="0 0 100 100" className="w-full h-full text-brand-primary" fill="currentColor">
                <path d="M50 5 C25 5 25 35 25 50 C25 75 50 95 50 95 C50 95 75 75 75 50 C75 35 75 5 50 5 Z" fill="none" stroke="currentColor" strokeWidth="4"/>
                <circle cx="50" cy="45" r="15" fill="none" stroke="currentColor" strokeWidth="4" />
                <line x1="50" y1="5" x2="50" y2="95" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2"/>
                <line x1="25" y1="50" x2="75" y2="50" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2"/>
              </svg>
            </div>
            {/* National Emblem simplified / District Welfare Society custom icon */}
            <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center border border-teal-100 text-teal-600 font-bold text-sm">
              TDWS
            </div>
          </div>

          {/* District Welfare Society Heading */}
          <h1 id="main-title" className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-gray-900 tracking-tight leading-tight uppercase">
            Thoothukudi District Welfare Society
          </h1>
          
          {/* Tamil Translation Section */}
          <p id="tamil-title" className="text-lg sm:text-xl md:text-2xl font-sans font-medium text-brand-primary mt-2 Tamil-Script font-semibold">
            தூத்துக்குடி மாவட்ட நலச் சங்கம்
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent rounded-full mt-4"></div>
          
          <p className="text-xs text-gray-500 font-mono mt-2 tracking-widest uppercase">
            Administered by District Collectorate | Collectorate Complex, Thoothukudi
          </p>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="w-full border-t border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            
            {/* Desktop Nav Items */}
            <div className="hidden md:flex space-x-1 lg:space-x-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    onClick={() => onNavigate(item.id)}
                    className={`px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-brand-primary/10 text-brand-primary font-semibold'
                        : 'text-gray-600 hover:text-brand-primary hover:bg-gray-50'
                    }`}
                  >
                    {currentLanguage === 'en' ? item.label : item.labelTa}
                  </button>
                );
              })}
            </div>

            {/* Language Switcher */}
            <div className="flex items-center gap-2">
              <button
                id="language-switch-btn"
                onClick={() => setLanguage(currentLanguage === 'en' ? 'ta' : 'en')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-brand-primary bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-full transition-colors duration-150 cursor-pointer"
                title={currentLanguage === 'en' ? 'தமிழ் பதிப்புக்கு மாற்றவும்' : 'Switch to English Version'}
              >
                <Globe className="w-3.5 h-3.5 text-brand-primary" />
                <span>{currentLanguage === 'en' ? 'தமிழ்' : 'English'}</span>
              </button>

              {/* Mobile menu button */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile menu, show/hide based on menu state */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-100 bg-gray-50 px-2 pt-2 pb-4 space-y-1 shadow-inner">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2.5 rounded-md text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-primary/10 text-brand-primary font-semibold border-l-4 border-brand-primary'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-brand-primary'
                  }`}
                >
                  {currentLanguage === 'en' ? item.label : item.labelTa}
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
