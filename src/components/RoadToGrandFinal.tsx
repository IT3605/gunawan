import React from 'react';
import { Star, Building2, Flag, Landmark, Trophy, ArrowUpRight, Calendar, Sparkles } from 'lucide-react';
import { FESTIVAL_IMAGES, CITY_ROUNDS } from '../data/festivalData';
import { CityRound } from '../types';

interface RoadToGrandFinalProps {
  onSelectCity: (city: CityRound) => void;
  onOpenPosterModal: () => void;
}

export const RoadToGrandFinal: React.FC<RoadToGrandFinalProps> = ({
  onSelectCity,
  onOpenPosterModal,
}) => {
  const manilaRound = CITY_ROUNDS.find((c) => c.id === 'manila');
  const bangkokRound = CITY_ROUNDS.find((c) => c.id === 'bangkok');
  const jakartaRound = CITY_ROUNDS.find((c) => c.id === 'jakarta');
  const chengduRound = CITY_ROUNDS.find((c) => c.id === 'chengdu');
  const taipeiRound = CITY_ROUNDS.find((c) => c.id === 'taipei');
  const grandFinalRound = CITY_ROUNDS.find((c) => c.id === 'grand-final');

  return (
    <section id="schedule" className="py-20 sm:py-24 px-4 sm:px-6 max-w-[1240px] mx-auto">
      {/* Section Header */}
      <div className="text-center mb-14 sm:mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002868] text-[#fceabb] text-xs font-bold uppercase tracking-wider mb-3">
          <Calendar className="w-3.5 h-3.5 text-[#f8b500]" />
          Regional Tour &amp; Championship
        </div>
        <h2 className="font-hanken text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          The Road to the Grand Final
        </h2>
        <p className="font-hanken text-base sm:text-lg text-[#b0c4de] max-w-2xl mx-auto">
          Follow the journey across major Asian cities leading up to the ultimate showcase.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        {/* Large Feature: Official Poster Card (Left column) */}
        <div
          id="bento-poster-card"
          onClick={onOpenPosterModal}
          className="md:col-span-5 lg:col-span-4 min-h-[500px] sm:min-h-[580px] rounded-2xl overflow-hidden shadow-2xl relative group cursor-pointer border border-[#d4af37]/30 bg-[#001433] flex flex-col justify-end"
        >
          <img
            src={FESTIVAL_IMAGES.officialPoster}
            alt="Asia All Star Festival Poster"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          {/* Subtle gradient overlay to ensure perfect contrast for text */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#001433] via-[#001a41]/50 to-transparent"></div>

          {/* Badge & Hover indicator */}
          <div className="absolute top-4 right-4 z-20">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#001a41]/90 backdrop-blur-md border border-[#d4af37]/60 text-xs font-bold text-[#fceabb] shadow-md group-hover:bg-[#d4af37] group-hover:text-[#001a41] transition-all">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Poster View</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Bottom Card Content */}
          <div className="relative z-10 p-6 sm:p-8 w-full bg-gradient-to-t from-[#00122e] via-[#00183c]/90 to-transparent">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] font-bold text-[#f8b500] uppercase tracking-wider">Tournament Visual</span>
            </div>
            <h3 className="font-hanken text-2xl sm:text-3xl font-bold text-[#d4af37] mb-2 group-hover:text-[#fceabb] transition-colors">
              Official Poster
            </h3>
            <p className="font-hanken text-sm text-[#d6e3ff]/90 mb-4 leading-relaxed">
              The definitive guide to the 2027 Asia All Star Festival events and locations.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#8ca8df] group-hover:text-[#d4af37] transition-colors">
              <span>Click to view tour dates &amp; flags</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        </div>

        {/* Bento Grid Content: Rounds & Cities (Right column) */}
        <div className="md:col-span-7 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {/* Rising Star Rounds Intro Box (Span 2 cols) */}
          <div
            id="bento-rising-star-card"
            className="sm:col-span-2 bg-[#ffffff] text-[#001a41] p-6 sm:p-8 rounded-2xl flex flex-col justify-center border-l-[6px] border-l-[#d4af37] shadow-xl relative overflow-hidden group hover:shadow-2xl transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#fef8e7] flex items-center justify-center border border-[#d4af37]/40 shadow-inner">
                <Star className="w-6 h-6 text-[#d4af37] fill-[#d4af37]" />
              </div>
              <h3 className="font-hanken text-xl sm:text-2xl font-bold text-[#001a41]">
                Rising Star Rounds
              </h3>
            </div>
            <p className="font-hanken text-base text-[#414755] leading-relaxed">
              Regional competitions identifying the top talents to represent their nations on the global stage.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[#e2e8f0]">
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#f0f3ff] text-[#0038b6]">
                5 Major Metropolises
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#fef8e7] text-[#9e3d00]">
                Pre-Selected National Qualifiers
              </span>
            </div>
          </div>

          {/* City Card 1: Manila & Jakarta */}
          <div
            id="bento-city-manila-jakarta"
            onClick={() => manilaRound && onSelectCity(manilaRound)}
            className="bg-[#ffffff] text-[#001a41] rounded-2xl p-6 shadow-md border border-[#c1c6d7]/40 hover:border-[#d4af37] hover:shadow-xl transition-all relative overflow-hidden group cursor-pointer flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#0038b6]/5 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-150"></div>
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#f0f3ff] flex items-center justify-center text-[#0038b6] mb-4 group-hover:bg-[#0038b6] group-hover:text-white transition-colors">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">🇵🇭 🇮🇩</span>
                <h4 className="font-hanken text-lg font-bold text-[#001a41] group-hover:text-[#0038b6] transition-colors">
                  Manila &amp; Jakarta
                </h4>
              </div>
              <p className="font-hanken text-sm text-[#414755] mb-2 font-medium">Southeast Asia Qualifiers</p>
              <p className="text-xs text-[#717786]">Apr 02-05 &amp; Jun 11-14, 2027</p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#f0f3ff] flex justify-between items-center text-xs font-bold text-[#0038b6]">
              <span>View Venue &amp; Rules</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* City Card 2: Taipei & Bangkok */}
          <div
            id="bento-city-taipei-bangkok"
            onClick={() => bangkokRound && onSelectCity(bangkokRound)}
            className="bg-[#ffffff] text-[#001a41] rounded-2xl p-6 shadow-md border border-[#c1c6d7]/40 hover:border-[#d4af37] hover:shadow-xl transition-all relative overflow-hidden group cursor-pointer flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#0038b6]/5 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-150"></div>
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#f0f3ff] flex items-center justify-center text-[#0038b6] mb-4 group-hover:bg-[#0038b6] group-hover:text-white transition-colors">
                <Flag className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">🇹🇼 🇹🇭</span>
                <h4 className="font-hanken text-lg font-bold text-[#001a41] group-hover:text-[#0038b6] transition-colors">
                  Taipei &amp; Bangkok
                </h4>
              </div>
              <p className="font-hanken text-sm text-[#414755] mb-2 font-medium">East Asia &amp; Indochina Qualifiers</p>
              <p className="text-xs text-[#717786]">Apr 30-May 03 &amp; Aug 06-09, 2027</p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#f0f3ff] flex justify-between items-center text-xs font-bold text-[#0038b6]">
              <span>View Venue &amp; Rules</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* City Card 3: Chengdu */}
          <div
            id="bento-city-chengdu"
            onClick={() => chengduRound && onSelectCity(chengduRound)}
            className="bg-[#ffffff] text-[#001a41] rounded-2xl p-6 shadow-md border border-[#c1c6d7]/40 hover:border-[#d4af37] hover:shadow-xl transition-all relative overflow-hidden group cursor-pointer flex flex-col justify-between"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-[#0038b6]/5 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-150"></div>
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#f0f3ff] flex items-center justify-center text-[#0038b6] mb-4 group-hover:bg-[#0038b6] group-hover:text-white transition-colors">
                <Landmark className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">🇨🇳</span>
                <h4 className="font-hanken text-lg font-bold text-[#001a41] group-hover:text-[#0038b6] transition-colors">
                  Chengdu
                </h4>
              </div>
              <p className="font-hanken text-sm text-[#414755] mb-2 font-medium">Mainland Qualifiers</p>
              <p className="text-xs text-[#717786]">June 25-28, 2027</p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#f0f3ff] flex justify-between items-center text-xs font-bold text-[#0038b6]">
              <span>View Venue &amp; Rules</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Grand Final Highlight Card (Navy with gold accent) */}
          <div
            id="bento-grand-final-card"
            onClick={() => grandFinalRound && onSelectCity(grandFinalRound)}
            className="bg-gradient-to-br from-[#001a41] via-[#002252] to-[#00122e] text-white rounded-2xl p-6 shadow-2xl border-b-4 border-b-[#d4af37] border-t border-l border-r border-[#d4af37]/30 relative overflow-hidden group cursor-pointer flex flex-col justify-between"
          >
            {/* Subtle star pattern overlay */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-[#d4af37]/20 flex items-center justify-center text-[#f8b500] mb-4 border border-[#d4af37]/40">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">🇲🇾 🇸🇬</span>
                <h4 className="font-hanken text-xl font-bold text-[#fceabb] group-hover:text-[#f8b500] transition-colors">
                  Grand Final
                </h4>
              </div>
              <p className="font-hanken text-sm text-[#a0b8e6] mb-2 font-medium">The Pinnacle Event</p>
            </div>

            <div className="relative z-10 mt-4 pt-3 border-t border-white/15 flex justify-between items-center">
              <div>
                <p className="font-hanken text-sm font-bold text-white">Malaysia - Singapore</p>
                <p className="text-xs text-[#d4af37] font-semibold">01-04 OCT 2027</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#d4af37] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
