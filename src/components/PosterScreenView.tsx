import React from 'react';
import { FESTIVAL_IMAGES, CITY_ROUNDS, EVENT_HIGHLIGHT_POINTS } from '../data/festivalData';
import { CityRound } from '../types';
import { Mail, Phone, Instagram, Facebook, Sparkles, Download, ArrowLeft, Ticket } from 'lucide-react';

interface PosterScreenViewProps {
  onBackToPortal?: () => void;
  onSelectCity: (city: CityRound) => void;
  onOpenRegister: () => void;
}

export const PosterScreenView: React.FC<PosterScreenViewProps> = ({
  onBackToPortal,
  onSelectCity,
  onOpenRegister,
}) => {
  const manila = CITY_ROUNDS.find((c) => c.id === 'manila')!;
  const jakarta = CITY_ROUNDS.find((c) => c.id === 'jakarta')!;
  const taipei = CITY_ROUNDS.find((c) => c.id === 'taipei')!;
  const bangkok = CITY_ROUNDS.find((c) => c.id === 'bangkok')!;
  const chengdu = CITY_ROUNDS.find((c) => c.id === 'chengdu')!;
  const grandFinal = CITY_ROUNDS.find((c) => c.id === 'grand-final')!;

  const handlePrintOrDownload = () => {
    window.print();
  };

  return (
    <div
      id="poster-screen-root"
      className="min-h-screen bg-[#071329] text-white font-montserrat antialiased relative overflow-x-hidden pb-16 pt-20"
    >
      {/* Background Image Overlay with Fixed Blend */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-fixed opacity-70 mix-blend-screen pointer-events-none"
        style={{ backgroundImage: `url('${FESTIVAL_IMAGES.heroPattern}')` }}
      ></div>
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#00102b]/80 via-[#031333]/90 to-[#020b1c]/95 pointer-events-none"></div>

      {/* Sticky top action controls */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 pt-4 pb-2 flex justify-between items-center">
        {onBackToPortal && (
          <button
            onClick={onBackToPortal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#001c47]/80 hover:bg-[#002e6e] text-[#fceabb] border border-[#d4af37]/40 text-xs font-bold transition-all shadow-md active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Interactive Hub</span>
          </button>
        )}

        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={onOpenRegister}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] text-xs font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all"
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>Register Team</span>
          </button>
          <button
            onClick={handlePrintOrDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#001f4d]/80 text-[#d6e3ff] hover:text-white border border-[#0038b6]/40 text-xs font-semibold hover:bg-[#002d6b] transition-all"
            title="Print or Save PDF Poster"
          >
            <Download className="w-3.5 h-3.5 text-[#d4af37]" />
            <span className="hidden sm:inline">Save Poster</span>
          </button>
        </div>
      </div>

      {/* Main Header Container */}
      <header className="py-8 px-4 text-center relative z-10 flex flex-col items-center max-w-6xl mx-auto">
        {/* Top Header Labels */}
        <div className="flex justify-between w-full max-w-5xl mb-3 px-4 opacity-80">
          <div className="text-xs sm:text-sm font-black tracking-[0.25em] text-[#f8b500] uppercase font-cinzel">
            ASF
          </div>
          <div className="text-xs sm:text-sm font-black tracking-[0.25em] text-[#f8b500] uppercase font-cinzel">
            RISING STAR
          </div>
        </div>

        <div className="text-xs sm:text-sm tracking-[0.28em] sm:tracking-[0.35em] mb-3 uppercase text-gray-300 font-semibold">
          International Music &amp; Dance Festival
        </div>

        {/* Grand Headline in Cinzel Serif Gold Gradient */}
        <h1
          id="poster-hero-title"
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-cinzel leading-none tracking-tight mb-4 px-2 select-none"
          style={{
            background: 'linear-gradient(to bottom, #fff6d9 0%, #fceabb 30%, #f8b500 70%, #b8860b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 4px 18px rgba(0, 0, 0, 0.8))',
          }}
        >
          ASIA ALL STAR<br />
          FESTIVAL
        </h1>
      </header>

      {/* Main Poster Content */}
      <main className="container mx-auto px-4 py-4 relative z-10 max-w-5xl flex flex-col gap-10 sm:gap-14">
        {/* SECTION 1: Rising Star Round - Rise and Shine */}
        <section
          id="rising-star-section"
          className="glass-dark rounded-3xl p-6 sm:p-10 md:p-12 text-center relative border border-[#d4af37]/30 backdrop-blur-xl"
        >
          <div className="inline-flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-[#f8b500]" />
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-[#f8b500] mb-8 sm:mb-10 tracking-wider font-hanken drop-shadow-md">
            RISING STAR ROUND - RISE AND SHINE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 text-left">
            {/* Manila */}
            <div
              id="poster-city-manila"
              onClick={() => onSelectCity(manila)}
              className="flex items-center gap-4 bg-[#002257]/80 hover:bg-[#002f78] p-4 sm:p-5 rounded-2xl border border-[#0047b3]/40 hover:border-[#d4af37] shadow-lg cursor-pointer transition-all transform hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0 shadow-md border-2 border-white/20">
                <span className="text-2xl" role="img" aria-label="Philippines Flag">🇵🇭</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-[#fceabb] transition-colors tracking-wide">
                  MANILA, PHILIPPINES
                </h3>
                <p className="text-xs text-gray-300 font-medium">{manila.dates}</p>
              </div>
            </div>

            {/* Jakarta */}
            <div
              id="poster-city-jakarta"
              onClick={() => onSelectCity(jakarta)}
              className="flex items-center gap-4 bg-[#002257]/80 hover:bg-[#002f78] p-4 sm:p-5 rounded-2xl border border-[#0047b3]/40 hover:border-[#d4af37] shadow-lg cursor-pointer transition-all transform hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0 shadow-md border-2 border-white/20">
                <span className="text-2xl" role="img" aria-label="Indonesia Flag">🇮🇩</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-[#fceabb] transition-colors tracking-wide">
                  JAKARTA, INDONESIA
                </h3>
                <p className="text-xs text-gray-300 font-medium">{jakarta.dates}</p>
              </div>
            </div>

            {/* Taipei */}
            <div
              id="poster-city-taipei"
              onClick={() => onSelectCity(taipei)}
              className="flex items-center gap-4 bg-[#002257]/80 hover:bg-[#002f78] p-4 sm:p-5 rounded-2xl border border-[#0047b3]/40 hover:border-[#d4af37] shadow-lg cursor-pointer transition-all transform hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0 shadow-md border-2 border-white/20">
                <span className="text-2xl" role="img" aria-label="Taiwan Flag">🇹🇼</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-[#fceabb] transition-colors tracking-wide">
                  TAIPEI, TAIWAN
                </h3>
                <p className="text-xs text-gray-300 font-medium">{taipei.dates}</p>
              </div>
            </div>

            {/* Bangkok */}
            <div
              id="poster-city-bangkok"
              onClick={() => onSelectCity(bangkok)}
              className="flex items-center gap-4 bg-[#002257]/80 hover:bg-[#002f78] p-4 sm:p-5 rounded-2xl border border-[#0047b3]/40 hover:border-[#d4af37] shadow-lg cursor-pointer transition-all transform hover:-translate-y-1 group md:col-start-1 lg:col-start-auto"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0 shadow-md border-2 border-white/20">
                <span className="text-2xl" role="img" aria-label="Thailand Flag">🇹🇭</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-[#fceabb] transition-colors tracking-wide">
                  BANGKOK, THAILAND
                </h3>
                <p className="text-xs text-gray-300 font-medium">{bangkok.dates}</p>
              </div>
            </div>

            {/* Chengdu */}
            <div
              id="poster-city-chengdu"
              onClick={() => onSelectCity(chengdu)}
              className="flex items-center gap-4 bg-[#002257]/80 hover:bg-[#002f78] p-4 sm:p-5 rounded-2xl border border-[#0047b3]/40 hover:border-[#d4af37] shadow-lg cursor-pointer transition-all transform hover:-translate-y-1 group"
            >
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden shrink-0 shadow-md border-2 border-white/20">
                <span className="text-2xl" role="img" aria-label="China Flag">🇨🇳</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-[#fceabb] transition-colors tracking-wide">
                  CHENGDU, CHINA
                </h3>
                <p className="text-xs text-gray-300 font-medium">{chengdu.dates}</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Grand Final Showcase */}
        <section
          id="grand-final-section"
          className="relative text-center mt-6 sm:mt-10 cursor-pointer"
          onClick={() => onSelectCity(grandFinal)}
        >
          {/* Decorative Gold Stars */}
          <div className="flex justify-center items-center gap-3 mb-[-18px] relative z-20">
            <svg className="w-7 h-7 text-[#f8b500] drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
            </svg>
            <svg className="w-11 h-11 text-[#f8b500] -mt-3 drop-shadow-xl" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
            </svg>
            <svg className="w-7 h-7 text-[#f8b500] drop-shadow-md" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
            </svg>
          </div>

          {/* Grand Final Center Pill Badge */}
          <div className="bg-[#000d24] border-4 border-[#f8b500] rounded-full py-2.5 px-8 sm:px-12 inline-block mx-auto mb-4 relative z-20 shadow-2xl">
            <h2 className="text-lg sm:text-2xl font-black tracking-[0.2em] uppercase text-white font-montserrat">
              GRAND FINAL
            </h2>
          </div>

          {/* Grand Final Card */}
          <div className="glass-dark rounded-3xl p-8 sm:p-12 md:p-14 border-2 border-[#f8b500] flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-10 shadow-[0_10px_40px_rgba(0,0,0,0.8)] relative z-10 pt-16 -mt-10 bg-gradient-to-r from-[#00173d] via-[#051a3d] to-[#00173d] hover:brightness-105 transition-all">
            {/* Overlapping Flag Icons */}
            <div className="flex gap-1 shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-2xl border-2 border-[#f8b500]">
                <span className="text-3xl sm:text-4xl" role="img" aria-label="Malaysia Flag">🇲🇾</span>
              </div>
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-2xl border-2 border-[#f8b500] -ml-5 sm:-ml-6 z-10">
                <span className="text-3xl sm:text-4xl" role="img" aria-label="Singapore Flag">🇸🇬</span>
              </div>
            </div>

            <div className="text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#f8b500] mb-1.5 tracking-wider font-hanken">
                MALAYSIA - SINGAPORE
              </h3>
              <p className="text-xl sm:text-2xl font-black text-white tracking-widest font-montserrat">
                01-04 OCT 2027
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: Event Highlights Checklist */}
        <section
          id="event-highlights-section"
          className="glass-dark rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row gap-8 sm:gap-12 items-center md:items-start border border-[#d4af37]/30 backdrop-blur-xl"
        >
          {/* Left Title in Gold Serif */}
          <div className="md:w-1/3 text-center md:text-left shrink-0">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-tight font-cinzel select-none"
              style={{
                background: 'linear-gradient(to bottom, #fff6d9 0%, #f8b500 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.6))',
              }}
            >
              EVENT<br />HIGHLIGHT
            </h2>
          </div>

          {/* Right Highlights Bullets */}
          <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-base sm:text-lg">
            <ul className="space-y-4">
              {EVENT_HIGHLIGHT_POINTS.slice(0, 3).map((item, idx) => (
                <li key={idx} className="flex items-center gap-3.5 group">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)] block shrink-0"></span>
                  <span className="font-medium text-white group-hover:text-[#fceabb] transition-colors">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <ul className="space-y-4">
              {EVENT_HIGHLIGHT_POINTS.slice(3, 6).map((item, idx) => (
                <li key={idx} className="flex items-center gap-3.5 group">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)] block shrink-0"></span>
                  <span className="font-medium text-white group-hover:text-[#fceabb] transition-colors">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      {/* Official Poster Footer with Socials & Contact Matching Image 3 */}
      <footer className="bg-black/75 backdrop-blur-md border-t border-gray-800 py-8 mt-12 relative z-10 w-full text-xs sm:text-sm">
        <div className="container mx-auto px-4 flex flex-col md:flex-row flex-wrap justify-center items-center gap-6 md:gap-10 text-gray-300">
          {/* Facebook */}
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#f8b500] transition-colors cursor-pointer group"
          >
            <div className="w-6 h-6 rounded-full bg-[#1877F2] flex items-center justify-center text-white">
              <Facebook className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-semibold">ASF - Asia All Stars Festival</span>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#f8b500] transition-colors cursor-pointer group"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white">
              <Instagram className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold">@asfallstars_official</span>
          </a>

          {/* Email */}
          <a
            href="mailto:asiaallstarsfestival@gmail.com"
            className="flex items-center gap-2 hover:text-[#f8b500] transition-colors cursor-pointer"
          >
            <Mail className="w-5 h-5 text-gray-400" />
            <span className="font-semibold">asiaallstarsfestival@gmail.com</span>
          </a>

          {/* WhatsApp / Phone */}
          <a
            href="https://wa.me/6287786688414"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#f8b500] transition-colors cursor-pointer"
          >
            <div className="w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center text-white">
              <Phone className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-semibold">+62 877-8668-8414 / +65 8120 5362</span>
          </a>
        </div>
      </footer>
    </div>
  );
};
