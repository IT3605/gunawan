import React from 'react';
import { X, Calendar, MapPin, Users, Award, Sparkles, CheckCircle2, Ticket, ArrowRight } from 'lucide-react';
import { CityRound } from '../types';

interface CityDetailModalProps {
  city: CityRound | null;
  onClose: () => void;
  onRegisterCity: (cityId: string) => void;
}

export const CityDetailModal: React.FC<CityDetailModalProps> = ({
  city,
  onClose,
  onRegisterCity,
}) => {
  if (!city) return null;

  return (
    <div
      id="city-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#001c47] text-white rounded-3xl max-w-2xl w-full overflow-hidden border border-[#d4af37]/40 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#002257] via-[#002e75] to-[#001c47] p-6 sm:p-8 border-b border-[#0038b6]/40 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/40 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl sm:text-4xl">{city.flag}</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37] px-2 py-0.5 rounded bg-[#001433]/70">
                  {city.regionType}
                </span>
                {city.isOpenForRegistration && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#00B67A]/20 text-[#00B67A] border border-[#00B67A]/40">
                    Registration Open
                  </span>
                )}
              </div>
              <h2 className="font-hanken text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {city.city}, {city.country}
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-[#d6e3ff] mt-4">
            <div className="flex items-center gap-1.5 bg-[#001433]/60 px-3 py-1.5 rounded-xl border border-[#0038b6]/30">
              <Calendar className="w-4 h-4 text-[#f8b500]" />
              <span className="font-semibold text-[#fceabb]">{city.dates}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-[#001433]/60 px-3 py-1.5 rounded-xl border border-[#0038b6]/30">
              <MapPin className="w-4 h-4 text-[#f8b500]" />
              <span>{city.venue}</span>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8ca8df] mb-2">
              Round Overview
            </h3>
            <p className="font-hanken text-sm sm:text-base text-[#d6e3ff] leading-relaxed">
              {city.description}
            </p>
          </div>

          {/* Quick Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#002868]/60 border border-[#0038b6]/30">
              <span className="text-[11px] font-semibold text-[#8ca8df] block">Auditorium Capacity</span>
              <p className="text-sm font-bold text-white mt-0.5">{city.capacity}</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#002868]/60 border border-[#0038b6]/30">
              <span className="text-[11px] font-semibold text-[#8ca8df] block">Grand Final Spots</span>
              <p className="text-sm font-bold text-[#fceabb] mt-0.5">{city.qualifierSpots} Finalists</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#002868]/60 border border-[#0038b6]/30 col-span-2 sm:col-span-1">
              <span className="text-[11px] font-semibold text-[#8ca8df] block">Adjudication</span>
              <p className="text-sm font-bold text-white mt-0.5">International Jury</p>
            </div>
          </div>

          {/* Host Highlights */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-3">
              Official Round Inclusions &amp; Events
            </h3>
            <div className="space-y-2.5">
              {city.highlights.map((h, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#002257]/80 border border-[#0038b6]/30 text-sm text-[#f9f9ff]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#f8b500] shrink-0" />
                  <span className="font-medium">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-[#001433] border-t border-[#002c6b] flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-xs text-[#8ca8df]">
            Early bird registration discounts available until 30 days before round.
          </span>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-white/20 text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => {
                onRegisterCity(city.id);
                onClose();
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] text-xs sm:text-sm font-bold shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <Ticket className="w-4 h-4" />
              <span>Register for this Round</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
