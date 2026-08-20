import React, { useState } from 'react';
import { X, CheckCircle, Ticket, Award, Calendar, User, Mail, Phone, MapPin, Sparkles, Download, Check } from 'lucide-react';
import { CITY_ROUNDS, COMPETITION_CATEGORIES } from '../data/festivalData';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCityId?: string;
  initialCategory?: string;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  initialCityId = 'manila',
  initialCategory = 'Urban & Street Dance Championship',
}) => {
  const [selectedCity, setSelectedCity] = useState(initialCityId);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [entryType, setEntryType] = useState<'performer' | 'crew' | 'spectator'>('crew');
  const [fullName, setFullName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Philippines');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [regId, setRegId] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `ASF-2027-${Math.floor(100000 + Math.random() * 900000)}`;
    setRegId(generatedId);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    onClose();
  };

  const activeCityObj = CITY_ROUNDS.find((c) => c.id === selectedCity) || CITY_ROUNDS[0];

  return (
    <div
      id="registration-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#001c47] text-white rounded-3xl max-w-2xl w-full overflow-hidden border border-[#d4af37]/40 shadow-2xl animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#002257] via-[#002e75] to-[#001c47] p-6 border-b border-[#0038b6]/40 flex justify-between items-center relative">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#d4af37] block">
              Official Entry Portal
            </span>
            <h2 className="font-hanken text-xl sm:text-2xl font-bold text-white mt-0.5">
              Asia All Star Festival 2027 Registration
            </h2>
          </div>
          <button
            onClick={onClose}
            className="bg-black/40 hover:bg-black text-white p-2 rounded-full backdrop-blur-sm transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">
          {isSubmitted ? (
            /* Registration Pass Result */
            <div className="flex flex-col items-center text-center py-4 space-y-6">
              <div className="w-16 h-16 rounded-full bg-[#00B67A]/20 border-2 border-[#00B67A] flex items-center justify-center text-[#00B67A] shadow-lg animate-bounce">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#fceabb] font-hanken">
                  Registration Confirmed!
                </h3>
                <p className="text-sm text-[#9cb5e6] mt-1 max-w-md">
                  Your entry credentials have been logged with the ASEAN Arts Committee.
                </p>
              </div>

              {/* Digital Pass Card */}
              <div className="w-full bg-[#00122e] rounded-2xl p-6 border-2 border-[#d4af37] text-left relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d4af37]/10 rounded-full blur-2xl pointer-events-none"></div>

                <div className="flex justify-between items-start border-b border-[#0038b6]/40 pb-4 mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[#d4af37] uppercase tracking-wider block">
                      OFFICIAL ENTRANT PASS
                    </span>
                    <h4 className="text-lg font-bold text-white font-hanken">
                      {teamName || fullName || 'ASEAN Performer'}
                    </h4>
                    <p className="text-xs text-[#9cb5e6]">Rep: {country}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 block font-mono">REG ID</span>
                    <span className="text-xs font-mono font-bold text-[#f8b500]">{regId}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-gray-400 block">Host Stage</span>
                    <span className="font-semibold text-white flex items-center gap-1 mt-0.5">
                      <span>{activeCityObj.flag}</span>
                      <span>{activeCityObj.city}</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Round Date</span>
                    <span className="font-semibold text-[#fceabb] mt-0.5 block">{activeCityObj.dates}</span>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-white/10">
                    <span className="text-gray-400 block">Category Division</span>
                    <span className="font-semibold text-white mt-0.5 block">{selectedCategory}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full justify-center pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-6 py-2.5 rounded-full bg-[#002257] hover:bg-[#002e75] text-white border border-[#0038b6] text-xs font-bold flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-[#d4af37]" />
                  <span>Download / Print Ticket</span>
                </button>
                <button
                  onClick={resetForm}
                  className="px-8 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] text-xs font-bold hover:brightness-110"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Registration Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Entry Type Switcher */}
              <div>
                <label className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider block mb-2">
                  Registration Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'crew', label: 'Dance Crew / Band' },
                    { id: 'performer', label: 'Solo Performer' },
                    { id: 'spectator', label: 'VIP Spectator Pass' },
                  ].map((type) => (
                    <button
                      type="button"
                      key={type.id}
                      onClick={() => setEntryType(type.id as any)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                        entryType === type.id
                          ? 'bg-[#0038b6] text-white border-[#d4af37] shadow-md'
                          : 'bg-[#002257] text-[#d6e3ff] border-[#0038b6]/30 hover:bg-[#002b6b]'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* City Round Selector */}
              <div>
                <label className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider block mb-2">
                  Select Regional Round / Stage
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-[#001433] border border-[#0038b6]/60 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                >
                  {CITY_ROUNDS.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.flag} {city.city}, {city.country} ({city.dates})
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Selector */}
              {entryType !== 'spectator' && (
                <div>
                  <label className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider block mb-2">
                    Competition Division
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-[#001433] border border-[#0038b6]/60 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    {COMPETITION_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.name}>
                        [{cat.discipline}] {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider block mb-1.5">
                    {entryType === 'crew' ? 'Group / Crew / Team Name' : 'Full Name / Stage Name'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={entryType === 'crew' ? teamName : fullName}
                    onChange={(e) =>
                      entryType === 'crew' ? setTeamName(e.target.value) : setFullName(e.target.value)
                    }
                    placeholder={entryType === 'crew' ? 'e.g. Manila Groovers Crew' : 'e.g. Maria Santos'}
                    className="w-full bg-[#001433] border border-[#0038b6]/60 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider block mb-1.5">
                    Country of Origin / Nationality *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-[#001433] border border-[#0038b6]/60 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="Philippines">🇵🇭 Philippines</option>
                    <option value="Indonesia">🇮🇩 Indonesia</option>
                    <option value="Thailand">🇹🇭 Thailand</option>
                    <option value="Malaysia">🇲🇾 Malaysia</option>
                    <option value="Singapore">🇸🇬 Singapore</option>
                    <option value="Vietnam">🇻🇳 Vietnam</option>
                    <option value="Taiwan">🇹🇼 Taiwan</option>
                    <option value="China">🇨🇳 China</option>
                    <option value="Other">🌏 Other International</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider block mb-1.5">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="artist@example.com"
                    className="w-full bg-[#001433] border border-[#0038b6]/60 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#8ca8df] uppercase tracking-wider block mb-1.5">
                    WhatsApp Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+62 / +65 / +63..."
                    className="w-full bg-[#001433] border border-[#0038b6]/60 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#002868]/40 border border-[#0038b6]/30 text-xs text-[#9cb5e6]">
                <p>
                  ✓ Submitting this form secures your audition slot. An official confirmation dossier and stage rehearsal timetable will be sent to your WhatsApp and email.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f1d570] to-[#d4af37] text-[#001a41] font-bold text-sm shadow-xl hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-2"
              >
                <Ticket className="w-4 h-4 text-[#001a41]" />
                <span>Complete Official Registration</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
