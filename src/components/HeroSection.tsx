import React from 'react';
import { ArrowRight, Calendar, Sparkles, Trophy, MapPin, Music } from 'lucide-react';
import { FESTIVAL_IMAGES } from '../data/festivalData';

interface HeroSectionProps {
  onRegisterClick: () => void;
  onViewScheduleClick: () => void;
  onPosterClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onRegisterClick,
  onViewScheduleClick,
  onPosterClick,
}) => {
  return (
    <section
      id="hero-section"
      className="relative w-full min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* Background Image with Dramatic Lighting & Navy Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{
          backgroundImage: `url('${FESTIVAL_IMAGES.heroTheater}')`,
        }}
        role="img"
        aria-label="Grand theater stage with dramatic golden spotlights"
      >
        {/* Navy layered overlay for contrast */}
        <div className="absolute inset-0 bg-[#001433]/75 via-[#001a41]/65 to-[#000f29]/90 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#001433] via-transparent to-transparent opacity-95"></div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Top Tagline / Category pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#002868]/80 border border-[#d4af37]/40 backdrop-blur-md mb-6 shadow-lg animate-in fade-in slide-in-from-bottom-3 duration-500">
          <Sparkles className="w-4 h-4 text-[#f8b500] animate-pulse" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#fceabb] uppercase">
            International Performing Arts Competition
          </span>
        </div>

        {/* Hero Title */}
        <h1
          id="hero-main-heading"
          className="font-hanken text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.12] sm:leading-[1.15] tracking-tight mb-6 max-w-4xl"
        >
          Celebrate ASEAN <br />
          <span className="text-gold-gradient drop-shadow-[0_2px_15px_rgba(248,181,0,0.3)]">
            Music &amp; Dance Excellence
          </span>
        </h1>

        {/* Subtext */}
        <p
          id="hero-subtext"
          className="font-hanken text-base sm:text-lg md:text-xl text-[#d6e3ff]/90 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
        >
          Join the premier international festival gathering the brightest talents across Southeast Asia.
          Experience cultural fusion, masterclasses, and world-class competition.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md sm:max-w-none mb-12">
          <button
            id="hero-register-now-btn"
            onClick={onRegisterClick}
            className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 bg-gradient-to-r from-[#d4af37] via-[#f1d570] to-[#d4af37] text-[#001a41] rounded-full font-bold text-base hover:brightness-110 active:scale-98 transition-all shadow-[0_4px_24px_rgba(212,175,55,0.4)] transform hover:-translate-y-0.5 group"
          >
            <span>Register Now</span>
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform text-[#001a41]" />
          </button>

          <button
            id="hero-view-schedule-btn"
            onClick={onViewScheduleClick}
            className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 bg-transparent border-2 border-[#d6e3ff]/80 text-[#ffffff] rounded-full font-bold text-base hover:bg-[#ffffff]/10 hover:border-white transition-all backdrop-blur-sm active:scale-98"
          >
            <Calendar className="w-4 h-4 mr-2 text-[#d4af37]" />
            <span>View Schedule</span>
          </button>

          <button
            id="hero-view-poster-btn"
            onClick={onPosterClick}
            className="w-full sm:w-auto inline-flex justify-center items-center px-6 py-4 bg-[#002252]/80 border border-[#d4af37]/50 text-[#fceabb] rounded-full font-semibold text-sm hover:bg-[#002e6e] transition-all backdrop-blur-sm shadow-md active:scale-98"
          >
            <Trophy className="w-4 h-4 mr-2 text-[#f8b500]" />
            <span>Tournament Poster</span>
          </button>
        </div>

        {/* Quick Highlights Bar under Hero */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 w-full max-w-4xl pt-6 border-t border-[#0038b6]/30">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#001a41]/60 border border-[#0038b6]/20 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-lg bg-[#0038b6]/40 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#f8b500]" />
            </div>
            <div className="text-left">
              <p className="text-xs text-[#9cb5e6] font-medium">5 Host Cities</p>
              <p className="text-sm font-bold text-white">Rising Star Tour</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#001a41]/60 border border-[#0038b6]/20 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-lg bg-[#0038b6]/40 flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5 text-[#f8b500]" />
            </div>
            <div className="text-left">
              <p className="text-xs text-[#9cb5e6] font-medium">Grand Final</p>
              <p className="text-sm font-bold text-[#fceabb]">Malaysia - SG</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#001a41]/60 border border-[#0038b6]/20 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-lg bg-[#0038b6]/40 flex items-center justify-center shrink-0">
              <Music className="w-5 h-5 text-[#f8b500]" />
            </div>
            <div className="text-left">
              <p className="text-xs text-[#9cb5e6] font-medium">Divisions</p>
              <p className="text-sm font-bold text-white">Dance &amp; Music</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#001a41]/60 border border-[#0038b6]/20 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-lg bg-[#0038b6]/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#f8b500]" />
            </div>
            <div className="text-left">
              <p className="text-xs text-[#9cb5e6] font-medium">Total Awards</p>
              <p className="text-sm font-bold text-[#d4af37]">$100K+ Endowments</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
