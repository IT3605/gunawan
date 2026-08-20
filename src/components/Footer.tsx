import React, { useState } from 'react';
import { Facebook, Instagram, Mail, Phone, ExternalLink, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onOpenRegister: () => void;
  onViewPoster: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenRegister, onViewPoster }) => {
  const [activeModalContent, setActiveModalContent] = useState<string | null>(null);

  return (
    <footer
      id="main-footer"
      className="w-full bg-[#001a41] border-t-4 border-[#d4af37] text-white pt-12 pb-8 mt-16"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-8 border-b border-[#0038b6]/30">
          {/* Brand Info */}
          <div className="text-left max-w-md">
            <h3 className="font-hanken text-2xl font-bold text-[#d4af37] mb-2">
              Asia All Star Festival
            </h3>
            <p className="text-xs sm:text-sm text-[#d6e3ff]/80 leading-relaxed">
              © 2027 Asia All Star Festival. Celebrating ASEAN Music &amp; Dance Excellence across Southeast Asia and East Asia.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#002868] hover:bg-[#1877F2] flex items-center justify-center text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#002868] hover:bg-[#E1306C] flex items-center justify-center text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:asiaallstarsfestival@gmail.com"
                className="w-8 h-8 rounded-full bg-[#002868] hover:bg-[#0038b6] flex items-center justify-center text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/6287786688414"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#002868] hover:bg-[#25D366] flex items-center justify-center text-white transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links matching Image 1 */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs sm:text-sm">
            <button
              onClick={() => setActiveModalContent('terms')}
              className="text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
            >
              Terms of Service
            </button>
            <button
              onClick={() => setActiveModalContent('privacy')}
              className="text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveModalContent('council')}
              className="text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
            >
              ASEAN Arts Council
            </button>
            <button
              onClick={() => setActiveModalContent('support')}
              className="text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
            >
              Contact Support
            </button>
            <button
              onClick={() => setActiveModalContent('sponsorships')}
              className="text-[#d6e3ff] hover:text-[#d4af37] transition-colors"
            >
              Sponsorships
            </button>
          </nav>
        </div>

        {/* Bottom Line */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#8ca8df]">
          <p>Official International Arts Sanctioning &amp; Global Exchange Program</p>
          <div className="flex items-center gap-4">
            <button
              onClick={onViewPoster}
              className="text-[#d4af37] hover:underline font-semibold"
            >
              View Official Poster
            </button>
            <span>•</span>
            <button
              onClick={onOpenRegister}
              className="text-[#fceabb] hover:underline font-semibold"
            >
              Register Performer
            </button>
          </div>
        </div>
      </div>

      {/* Info Modals */}
      {activeModalContent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
          onClick={() => setActiveModalContent(null)}
        >
          <div
            className="bg-[#001c47] text-white p-6 sm:p-8 rounded-3xl max-w-lg w-full border border-[#d4af37]/40 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-hanken text-xl font-bold text-[#fceabb]">
              {activeModalContent === 'terms' && 'Festival Terms & Regulations'}
              {activeModalContent === 'privacy' && 'Privacy Policy & Performer Rights'}
              {activeModalContent === 'council' && 'About ASEAN Arts Council'}
              {activeModalContent === 'support' && 'Festival Support & Inquiries'}
              {activeModalContent === 'sponsorships' && 'Partnership & Sponsorship Opportunities'}
            </h3>
            <p className="text-sm text-[#d6e3ff] leading-relaxed">
              {activeModalContent === 'terms' &&
                'All competing teams and solo entrants agree to adhere to ASEAN Arts Council rules regarding original music rights, costume decency, and respectful cultural representation.'}
              {activeModalContent === 'privacy' &&
                'Participant information is stored strictly for competition staging, stage accreditation passes, and broadcasting rights verification.'}
              {activeModalContent === 'council' &&
                'The ASEAN Arts Council is an international alliance celebrating Southeast Asian cultural heritage, music conservatory education, and contemporary performing arts.'}
              {activeModalContent === 'support' &&
                'For urgent coordinator assistance, contact asiaallstarsfestival@gmail.com or reach out via WhatsApp at +62 877-8668-8414 / +65 8120 5362.'}
              {activeModalContent === 'sponsorships' &&
                'Brand partners gain premier stage visibility across 5 major host capitals, live broadcast streams, and scholarship naming endowments.'}
            </p>
            <div className="pt-3 text-right">
              <button
                onClick={() => setActiveModalContent(null)}
                className="px-5 py-2 rounded-full bg-[#0038b6] text-white text-xs font-bold hover:bg-[#004cd6]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
