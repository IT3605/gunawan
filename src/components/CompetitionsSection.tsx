import React, { useState } from 'react';
import { Award, Flame, Sparkles, Mic, Music, HeartHandshake, CheckCircle2, Trophy, Clock } from 'lucide-react';
import { COMPETITION_CATEGORIES } from '../data/festivalData';
import { CompetitionCategory } from '../types';

interface CompetitionsSectionProps {
  onSelectCategoryForRegister?: (catName: string) => void;
}

export const CompetitionsSection: React.FC<CompetitionsSectionProps> = ({
  onSelectCategoryForRegister,
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<'All' | 'Dance' | 'Music' | 'Cultural Fusion'>('All');
  const [activeCategory, setActiveCategory] = useState<CompetitionCategory>(COMPETITION_CATEGORIES[0]);

  const filteredCategories = selectedDiscipline === 'All'
    ? COMPETITION_CATEGORIES
    : COMPETITION_CATEGORIES.filter((c) => c.discipline === selectedDiscipline);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'flame':
        return <Flame className="w-5 h-5 text-[#f8b500]" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-[#f8b500]" />;
      case 'mic':
        return <Mic className="w-5 h-5 text-[#f8b500]" />;
      case 'music':
        return <Music className="w-5 h-5 text-[#f8b500]" />;
      case 'heart-handshake':
        return <HeartHandshake className="w-5 h-5 text-[#f8b500]" />;
      default:
        return <Award className="w-5 h-5 text-[#f8b500]" />;
    }
  };

  return (
    <section id="competitions" className="py-20 sm:py-24 px-4 sm:px-6 max-w-[1240px] mx-auto">
      {/* Section Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#002868] text-[#fceabb] text-xs font-bold uppercase tracking-wider mb-3">
          <Trophy className="w-3.5 h-3.5 text-[#f8b500]" />
          Categories &amp; Judging Standards
        </div>
        <h2 className="font-hanken text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          Competition Divisions
        </h2>
        <p className="font-hanken text-base sm:text-lg text-[#b0c4de] max-w-2xl mx-auto">
          Showcase your artistic mastery in front of an esteemed panel of international conservatory judges and choreographers.
        </p>

        {/* Discipline Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {(['All', 'Dance', 'Music', 'Cultural Fusion'] as const).map((disc) => (
            <button
              key={disc}
              onClick={() => setSelectedDiscipline(disc)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedDiscipline === disc
                  ? 'bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] shadow-lg shadow-[#d4af37]/20 scale-105'
                  : 'bg-[#002257] text-[#d6e3ff] hover:bg-[#002e75]'
              }`}
            >
              {disc === 'All' ? 'All Divisions' : disc}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Two-Column Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Category Selector List */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setActiveCategory(cat)}
              className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                activeCategory.id === cat.id
                  ? 'bg-[#002257] border-[#d4af37] shadow-xl translate-x-1 sm:translate-x-2'
                  : 'bg-[#00183c] border-[#0038b6]/30 hover:border-[#0038b6] hover:bg-[#001d4a]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#001433] flex items-center justify-center border border-[#0038b6]/40">
                    {getCategoryIcon(cat.icon)}
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#0038b6]/40 text-[#fceabb]">
                    {cat.discipline}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#d4af37]">{cat.prizePool}</span>
              </div>
              <h3 className="font-hanken text-lg font-bold text-white mb-1">
                {cat.name}
              </h3>
              <p className="text-xs text-[#9cb5e6] line-clamp-2">
                {cat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Right Column: Active Category Details Card */}
        <div className="lg:col-span-7 bg-[#ffffff] text-[#001a41] rounded-3xl p-6 sm:p-10 shadow-2xl border-t-4 border-t-[#d4af37] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f0f3ff] text-[#0038b6]">
                {activeCategory.discipline} Championship
              </span>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#9e3d00] bg-[#fef8e7] px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5" />
                <span>Max {activeCategory.maxDuration}</span>
              </div>
            </div>

            <h3 className="font-hanken text-2xl sm:text-3xl font-bold text-[#001a41] mb-3">
              {activeCategory.name}
            </h3>
            <p className="font-hanken text-base text-[#414755] mb-6 leading-relaxed">
              {activeCategory.description}
            </p>

            {/* Division & Prize Pill Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-[#f9f9ff] border border-[#c1c6d7]/30">
                <span className="text-xs font-bold text-[#717786] uppercase block mb-1">
                  Age Classifications
                </span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {activeCategory.ageDivisions.map((div, i) => (
                    <span key={i} className="text-xs font-semibold px-2 py-0.5 rounded bg-white text-[#001a41] border border-[#c1c6d7]/40">
                      {div}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#fef8e7] border border-[#d4af37]/30">
                <span className="text-xs font-bold text-[#9e3d00] uppercase block mb-1">
                  Grand Final Prize Pool
                </span>
                <p className="text-base font-bold text-[#001a41] mt-1">
                  {activeCategory.prizePool}
                </p>
              </div>
            </div>

            {/* Criteria List */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#001a41] mb-3">
                Scoring &amp; Adjudication Matrix (100 Points Total)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeCategory.criteria.map((crit, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-[#414755] bg-[#f0f3ff] p-2.5 rounded-xl font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#0038b6] shrink-0" />
                    <span>{crit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="pt-6 border-t border-[#e2e8f0] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[#717786]">
              Audio submissions: High-res WAV/MP3 uploaded 14 days prior.
            </span>
            <button
              onClick={() => onSelectCategoryForRegister && onSelectCategoryForRegister(activeCategory.name)}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f8b500] text-[#001a41] font-bold text-sm shadow-md hover:brightness-110 active:scale-95 transition-all"
            >
              Register for this Division
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
