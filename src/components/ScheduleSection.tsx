import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Tag, Check, Download } from 'lucide-react';
import { SCHEDULE_EVENTS, CITY_ROUNDS } from '../data/festivalData';

export const ScheduleSection: React.FC = () => {
  const [selectedRoundFilter, setSelectedRoundFilter] = useState<string>('all');
  const [savedEventIds, setSavedEventIds] = useState<string[]>([]);

  const filteredEvents = selectedRoundFilter === 'all'
    ? SCHEDULE_EVENTS
    : SCHEDULE_EVENTS.filter((e) => e.roundId === selectedRoundFilter);

  const toggleSaveEvent = (id: string) => {
    if (savedEventIds.includes(id)) {
      setSavedEventIds(savedEventIds.filter((item) => item !== id));
    } else {
      setSavedEventIds([...savedEventIds, id]);
    }
  };

  const getTagColor = (type: string) => {
    switch (type) {
      case 'Qualifier':
        return 'bg-[#0038b6]/30 text-[#adc6ff] border-[#0038b6]/60';
      case 'Masterclass':
        return 'bg-[#9e3d00]/30 text-[#ffb595] border-[#9e3d00]/60';
      case 'Showcase':
        return 'bg-[#d4af37]/30 text-[#fceabb] border-[#d4af37]/60';
      case 'Ceremony':
        return 'bg-purple-900/40 text-purple-200 border-purple-500/50';
      default:
        return 'bg-[#002868] text-white border-white/20';
    }
  };

  return (
    <section id="schedule-timeline" className="py-20 sm:py-24 bg-[#001433] border-t border-[#0038b6]/20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002868] text-[#fceabb] text-xs font-bold uppercase tracking-wider mb-3">
            <Calendar className="w-3.5 h-3.5 text-[#f8b500]" />
            Official Tour Timetable
          </div>
          <h2 className="font-hanken text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Festival &amp; Qualifier Schedule
          </h2>
          <p className="font-hanken text-base sm:text-lg text-[#b0c4de] max-w-2xl mx-auto">
            From the preliminary battles across five regional capitals to the Grand Final Gala in Malaysia and Singapore.
          </p>

          {/* City Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            <button
              onClick={() => setSelectedRoundFilter('all')}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedRoundFilter === 'all'
                  ? 'bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] shadow-md scale-105'
                  : 'bg-[#002257] text-[#d6e3ff] hover:bg-[#002e75]'
              }`}
            >
              All Schedule ({SCHEDULE_EVENTS.length})
            </button>
            {CITY_ROUNDS.map((city) => (
              <button
                key={city.id}
                onClick={() => setSelectedRoundFilter(city.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
                  selectedRoundFilter === city.id
                    ? 'bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] shadow-md scale-105'
                    : 'bg-[#002257] text-[#d6e3ff] hover:bg-[#002e75]'
                }`}
              >
                <span>{city.flag}</span>
                <span>{city.city}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Schedule Cards Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredEvents.map((evt) => {
            const isSaved = savedEventIds.includes(evt.id);
            return (
              <div
                key={evt.id}
                className="bg-[#001c47] rounded-2xl p-5 sm:p-6 border border-[#0038b6]/30 hover:border-[#d4af37]/60 shadow-lg hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${getTagColor(
                        evt.type
                      )}`}
                    >
                      {evt.type}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-[#d4af37] font-semibold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{evt.time}</span>
                    </div>
                  </div>

                  <h3 className="font-hanken text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                    {evt.title}
                  </h3>

                  <div className="flex flex-col gap-1.5 mt-3 text-xs text-[#9cb5e6]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#f8b500]" />
                      <span className="font-semibold text-[#fceabb]">{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#f8b500]" />
                      <span>{evt.location} ({evt.city})</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#002c6b] flex items-center justify-between">
                  <span className="text-[11px] text-[#717786]">Live Scoring &amp; Stream Broadcast</span>
                  <button
                    onClick={() => toggleSaveEvent(evt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                      isSaved
                        ? 'bg-[#00B67A] text-white'
                        : 'bg-[#002c6b] text-[#d6e3ff] hover:bg-[#0038b6] hover:text-white'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Saved to Itinerary</span>
                      </>
                    ) : (
                      <>
                        <Tag className="w-3.5 h-3.5" />
                        <span>Bookmark Event</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
