import React, { useState } from 'react';
import { Globe, ChevronDown, Menu, X, Sparkles, Award } from 'lucide-react';
import { LANGUAGES } from '../data/festivalData';
import { ViewMode } from '../types';

interface TopNavBarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onOpenRegister: () => void;
  selectedLang: string;
  onSelectLang: (langCode: string) => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentView,
  onViewChange,
  onOpenRegister,
  selectedLang,
  onSelectLang,
}) => {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeLangObj = LANGUAGES.find((l) => l.code === selectedLang) || LANGUAGES[0];

  const handleNavClick = (targetId: string) => {
    setMobileMenuOpen(false);
    if (currentView === 'poster-tournament') {
      onViewChange('full-festival');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-top-navbar"
      className="fixed top-0 left-0 w-full z-50 bg-[#001a41]/95 backdrop-blur-md border-b border-[#0038b6]/30 shadow-lg transition-all duration-300"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center">
        {/* Brand Logo / Title */}
        <div
          id="nav-brand-logo"
          onClick={() => onViewChange('full-festival')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#fceabb] via-[#f8b500] to-[#d4af37] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Award className="w-5 h-5 text-[#001a41]" />
          </div>
          <div>
            <span className="font-hanken text-lg sm:text-xl font-bold tracking-tight text-[#d4af37] group-hover:text-[#fceabb] transition-colors">
              Asia All Star Festival
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-bold tracking-widest text-[#a0b8e6] px-2 py-0.5 rounded bg-[#002868]">
              ASEAN 2027
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav id="desktop-nav-links" className="hidden lg:flex items-center gap-6">
          <button
            id="nav-link-competitions"
            onClick={() => handleNavClick('competitions')}
            className="text-sm font-medium text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
          >
            Competitions
          </button>
          <button
            id="nav-link-schedule"
            onClick={() => handleNavClick('schedule')}
            className="text-sm font-medium text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
          >
            Schedule
          </button>
          <button
            id="nav-link-highlights"
            onClick={() => handleNavClick('highlights')}
            className="text-sm font-medium text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
          >
            Highlights
          </button>
          <button
            id="nav-link-venues"
            onClick={() => handleNavClick('venues')}
            className="text-sm font-medium text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
          >
            Venues
          </button>

          {/* View Mode Switcher Pill */}
          <div className="flex items-center bg-[#00122e] p-1 rounded-full border border-[#0038b6]/40">
            <button
              id="nav-view-main"
              onClick={() => onViewChange('full-festival')}
              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                currentView === 'full-festival'
                  ? 'bg-[#0038b6] text-white shadow-sm'
                  : 'text-[#9cb5e6] hover:text-white'
              }`}
            >
              Main Portal
            </button>
            <button
              id="nav-view-poster"
              onClick={() => onViewChange('poster-tournament')}
              className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center gap-1 transition-all ${
                currentView === 'poster-tournament'
                  ? 'bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] shadow-md font-bold'
                  : 'text-[#d4af37] hover:text-white'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              Tournament Poster
            </button>
          </div>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              id="nav-lang-selector-btn"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 text-sm font-medium text-[#d6e3ff] hover:text-[#d4af37] px-2.5 py-1.5 rounded-lg hover:bg-[#002b66] transition-colors"
            >
              <Globe className="w-4 h-4 text-[#d4af37]" />
              <span>{activeLangObj.name}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {langDropdownOpen && (
              <div
                id="nav-lang-dropdown-menu"
                className="absolute right-0 mt-2 w-52 bg-[#001c47] rounded-xl shadow-2xl py-2 border border-[#d4af37]/30 z-50 animate-in fade-in zoom-in-95 duration-150"
              >
                <div className="px-3 py-1 text-[11px] font-bold text-[#8ca8df] uppercase tracking-wider border-b border-[#002b66] mb-1">
                  Select Language
                </div>
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      onSelectLang(lang.code);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
                      selectedLang === lang.code
                        ? 'bg-[#0038b6] text-white font-bold'
                        : 'text-[#d6e3ff] hover:bg-[#002b66] hover:text-[#d4af37]'
                    }`}
                  >
                    <span>{lang.name}</span>
                    <span className="text-[10px] text-opacity-70 opacity-60">{lang.native}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Join Now CTA Button */}
          <button
            id="nav-join-now-btn"
            onClick={onOpenRegister}
            className="bg-gradient-to-r from-[#d4af37] via-[#f1d570] to-[#d4af37] text-[#001a41] px-6 py-2 rounded-full font-bold text-sm hover:brightness-110 active:scale-95 transition-all shadow-[0_2px_12px_rgba(212,175,55,0.35)]"
          >
            Join Now
          </button>
        </nav>

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            id="mobile-join-cta-header"
            onClick={onOpenRegister}
            className="bg-[#d4af37] text-[#001a41] px-3.5 py-1.5 rounded-full font-bold text-xs shadow"
          >
            Join Now
          </button>
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#d4af37] p-1.5 rounded-lg hover:bg-[#002868]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#00183c] border-b border-[#d4af37]/30 px-6 py-5 flex flex-col gap-4 animate-in slide-in-from-top-4 duration-200"
        >
          <div className="flex justify-between items-center pb-3 border-b border-[#002c6b]">
            <span className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider">Navigation View</span>
            <div className="flex bg-[#00122e] p-1 rounded-full">
              <button
                onClick={() => {
                  onViewChange('full-festival');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 text-xs rounded-full ${
                  currentView === 'full-festival' ? 'bg-[#0038b6] text-white font-bold' : 'text-[#8ca8df]'
                }`}
              >
                Portal
              </button>
              <button
                onClick={() => {
                  onViewChange('poster-tournament');
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1 text-xs rounded-full ${
                  currentView === 'poster-tournament' ? 'bg-[#d4af37] text-[#001a41] font-bold' : 'text-[#d4af37]'
                }`}
              >
                Poster
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => handleNavClick('competitions')}
              className="text-left text-base font-semibold text-[#d6e3ff] hover:text-[#d4af37] py-1"
            >
              Competitions
            </button>
            <button
              onClick={() => handleNavClick('schedule')}
              className="text-left text-base font-semibold text-[#d6e3ff] hover:text-[#d4af37] py-1"
            >
              Schedule & Rounds
            </button>
            <button
              onClick={() => handleNavClick('highlights')}
              className="text-left text-base font-semibold text-[#d6e3ff] hover:text-[#d4af37] py-1"
            >
              Festival Highlights
            </button>
            <button
              onClick={() => handleNavClick('venues')}
              className="text-left text-base font-semibold text-[#d6e3ff] hover:text-[#d4af37] py-1"
            >
              Venues & Stages
            </button>
          </div>

          {/* Mobile Languages */}
          <div className="pt-3 border-t border-[#002c6b]">
            <span className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider block mb-2">Language</span>
            <div className="grid grid-cols-2 gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onSelectLang(lang.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-xs text-left p-2 rounded-lg ${
                    selectedLang === lang.code ? 'bg-[#0038b6] text-white font-bold' : 'bg-[#002252] text-[#d6e3ff]'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenRegister();
            }}
            className="w-full bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] py-3 rounded-xl font-bold text-center shadow-lg mt-2"
          >
            Register Now for ASEAN 2027
          </button>
        </div>
      )}
    </header>
  );
};
