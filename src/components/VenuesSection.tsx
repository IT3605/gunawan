import React, { useState } from 'react';
import { MapPin, Users, Building, Sparkles, Compass } from 'lucide-react';
import { CITY_ROUNDS } from '../data/festivalData';
import { CityRound } from '../types';

interface VenuesSectionProps {
  onSelectCity: (city: CityRound) => void;
}

export const VenuesSection: React.FC<VenuesSectionProps> = ({ onSelectCity }) => {
  const [activeVenueCity, setActiveVenueCity] = useState<CityRound>(CITY_ROUNDS[0]);

  return (
    <section id="venues" className="py-20 sm:py-24 px-4 sm:px-6 max-w-[1240px] mx-auto">
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002868] text-[#fceabb] text-xs font-bold uppercase tracking-wider mb-3">
          <Building className="w-3.5 h-3.5 text-[#f8b500]" />
          Acoustic &amp; Theatrical Excellence
        </div>
        <h2 className="font-hanken text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          World-Class Host Venues
        </h2>
        <p className="font-hanken text-base sm:text-lg text-[#b0c4de] max-w-2xl mx-auto">
          Experience state-of-the-art concert halls, proscenium stages, and specialized dance sprung floors built for peak performance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CITY_ROUNDS.map((item) => {
          const isSelected = activeVenueCity.id === item.id;
          return (
            <div
              key={item.id}
              onClick={() => {
                setActiveVenueCity(item);
                onSelectCity(item);
              }}
              className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                isSelected
                  ? 'bg-gradient-to-b from-[#00245e] to-[#00183c] border-[#d4af37] shadow-xl shadow-[#d4af37]/15 transform -translate-y-1'
                  : 'bg-[#001c47] border-[#0038b6]/30 hover:border-[#0038b6] hover:bg-[#002257]'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{item.flag}</span>
                  <div>
                    <h3 className="font-hanken text-lg font-bold text-white">
                      {item.city}
                    </h3>
                    <p className="text-xs text-[#9cb5e6]">{item.country}</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#001433] text-[#d4af37] border border-[#d4af37]/30">
                  {item.dates}
                </span>
              </div>

              <div className="space-y-2 mb-4 text-xs text-[#d6e3ff]">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#f8b500] shrink-0" />
                  <span className="font-semibold text-white">{item.venue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#717786] shrink-0" />
                  <span>Capacity: {item.capacity}</span>
                </div>
              </div>

              <p className="text-xs text-[#9cb5e6] line-clamp-2 mb-4">
                {item.description}
              </p>

              <div className="pt-3 border-t border-[#002c6b] flex items-center justify-between text-xs font-bold text-[#fceabb]">
                <span>View Stage Specifications</span>
                <Sparkles className="w-3.5 h-3.5 text-[#f8b500]" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
