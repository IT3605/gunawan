import React, { useState } from 'react';
import { Sparkles, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import { FESTIVAL_HIGHLIGHTS } from '../data/festivalData';
import { HighlightItem } from '../types';

interface HighlightsSectionProps {
  onRegisterInterest?: (highlightTitle: string) => void;
}

export const HighlightsSection: React.FC<HighlightsSectionProps> = ({ onRegisterInterest }) => {
  const [selectedHighlight, setSelectedHighlight] = useState<HighlightItem | null>(null);

  return (
    <section id="highlights" className="py-20 sm:py-24 bg-[#0a1b38] border-t border-b border-[#0038b6]/20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002868] text-[#fceabb] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#f8b500]" />
            Artistic &amp; Cultural Immersion
          </div>
          <h2 className="font-hanken text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Festival Highlights
          </h2>
          <p className="font-hanken text-base sm:text-lg text-[#b0c4de] max-w-2xl mx-auto">
            More than just a competition, it's a celebration of artistry.
          </p>
        </div>

        {/* 4-Card Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {FESTIVAL_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.id}
              id={`highlight-card-${item.id}`}
              onClick={() => setSelectedHighlight(item)}
              className="bg-[#ffffff] text-[#001a41] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer flex flex-col justify-between transform hover:-translate-y-1.5 border border-[#c1c6d7]/30"
            >
              <div>
                {/* Image Container with Zoom Effect */}
                <div className="h-52 overflow-hidden relative bg-[#00122e]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001a41]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute top-3 left-3 bg-[#001a41]/85 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-[#fceabb] border border-[#d4af37]/40 shadow">
                    0{idx + 1}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <span className="text-[11px] font-bold text-[#0038b6] uppercase tracking-wider block mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-hanken text-xl font-bold text-[#001a41] mb-2 group-hover:text-[#0038b6] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-hanken text-sm text-[#414755] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Action Hint */}
              <div className="px-6 pb-5 pt-2 border-t border-[#f0f3ff] flex items-center justify-between text-xs font-bold text-[#0038b6]">
                <span>Explore Details</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Highlight Details Modal */}
      {selectedHighlight && (
        <div
          id="highlight-details-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedHighlight(null)}
        >
          <div
            className="bg-[#001c47] text-white rounded-3xl max-w-2xl w-full overflow-hidden border border-[#d4af37]/40 shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image Header */}
            <div className="relative h-64 sm:h-72 w-full bg-[#00122e]">
              <img
                src={selectedHighlight.imageUrl}
                alt={selectedHighlight.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001c47] via-[#001c47]/50 to-transparent"></div>
              <button
                onClick={() => setSelectedHighlight(null)}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-2 rounded-full backdrop-blur-sm transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37] px-2.5 py-0.5 rounded bg-[#001433]/80 border border-[#d4af37]/40">
                  {selectedHighlight.category}
                </span>
                <h3 className="font-hanken text-2xl sm:text-3xl font-bold text-white mt-1">
                  {selectedHighlight.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 flex flex-col gap-5">
              <p className="font-hanken text-base text-[#d6e3ff] leading-relaxed">
                {selectedHighlight.details}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-3">
                  Key Experiences &amp; Inclusions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedHighlight.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#002868]/60 border border-[#0038b6]/30 text-sm text-[#f9f9ff]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-[#0038b6]/40">
                <button
                  onClick={() => setSelectedHighlight(null)}
                  className="px-6 py-2.5 rounded-full border border-white/20 text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  Close
                </button>
                {onRegisterInterest && (
                  <button
                    onClick={() => {
                      onRegisterInterest(selectedHighlight.title);
                      setSelectedHighlight(null);
                    }}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] text-sm font-bold shadow-lg hover:brightness-110 transition-all"
                  >
                    Register For This Event
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
