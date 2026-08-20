import React from 'react';
import { X, Sparkles, ArrowRight, Download, Eye, ExternalLink } from 'lucide-react';
import { FESTIVAL_IMAGES } from '../data/festivalData';

interface RisingStarPosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFullPosterView: () => void;
  onOpenRegister: () => void;
}

export const RisingStarPosterModal: React.FC<RisingStarPosterModalProps> = ({
  isOpen,
  onClose,
  onOpenFullPosterView,
  onOpenRegister,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="rising-star-poster-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#001c47] text-white rounded-3xl max-w-4xl w-full overflow-hidden border border-[#d4af37]/40 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Poster Image */}
        <div className="md:w-1/2 bg-[#000f29] p-4 flex items-center justify-center relative min-h-[360px] md:min-h-[500px]">
          <img
            src={FESTIVAL_IMAGES.officialPoster}
            alt="Asia All Star Festival 2027 Official Poster"
            className="w-full h-full max-h-[520px] object-contain rounded-xl shadow-2xl"
          />
          <div className="absolute top-6 left-6">
            <span className="bg-[#001433]/90 text-[#fceabb] px-3 py-1 rounded-full text-xs font-bold border border-[#d4af37]/40 shadow">
              Official Tournament Visual
            </span>
          </div>
        </div>

        {/* Right Details & Fast CTAs */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between bg-[#00183c]">
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                Rise &amp; Shine 2027
              </span>
              <button
                onClick={onClose}
                className="bg-black/40 hover:bg-black text-white p-1.5 rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-hanken text-2xl sm:text-3xl font-bold text-white mb-2">
              Asia All Star Festival
            </h3>
            <p className="text-xs text-[#8ca8df] mb-4 uppercase tracking-widest font-semibold">
              International Music &amp; Dance Festival
            </p>

            <div className="space-y-3 mb-6 text-xs sm:text-sm text-[#d6e3ff]">
              <div className="p-3 rounded-xl bg-[#002257] border border-[#0038b6]/30">
                <span className="font-bold text-[#fceabb] block mb-1">
                  ⭐ Rising Star Regional Rounds:
                </span>
                <p className="text-xs text-[#9cb5e6]">
                  Manila (Apr 02-05) • Bangkok (Apr 30-May 03) • Jakarta (Jun 11-14) • Chengdu (Jun 25-28) • Taipei (Aug 06-09)
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#002257] border border-[#d4af37]/40">
                <span className="font-bold text-[#d4af37] block mb-1">
                  🏆 Grand Championship Finals:
                </span>
                <p className="text-xs text-white">
                  Malaysia - Singapore • 01-04 OCT 2027
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-[#002c6b]">
            <button
              onClick={() => {
                onClose();
                onOpenFullPosterView();
              }}
              className="w-full py-3 rounded-xl bg-[#0038b6] hover:bg-[#0047d1] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <Eye className="w-4 h-4 text-[#fceabb]" />
              <span>Switch to Interactive Poster Screen</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenRegister();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-98 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Register Performer / Crew</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
