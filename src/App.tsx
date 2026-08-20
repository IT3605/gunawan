import React, { useState } from 'react';
import { TopNavBar } from './components/TopNavBar';
import { HeroSection } from './components/HeroSection';
import { RoadToGrandFinal } from './components/RoadToGrandFinal';
import { HighlightsSection } from './components/HighlightsSection';
import { CompetitionsSection } from './components/CompetitionsSection';
import { ScheduleSection } from './components/ScheduleSection';
import { VenuesSection } from './components/VenuesSection';
import { PosterScreenView } from './components/PosterScreenView';
import { Footer } from './components/Footer';
import { CityDetailModal } from './components/CityDetailModal';
import { RegistrationModal } from './components/RegistrationModal';
import { RisingStarPosterModal } from './components/RisingStarPosterModal';
import { CityRound, ViewMode } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('full-festival');
  const [selectedCity, setSelectedCity] = useState<CityRound | null>(null);
  const [selectedLang, setSelectedLang] = useState<string>('en');
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isPosterModalOpen, setIsPosterModalOpen] = useState(false);
  const [registrationPrefill, setRegistrationPrefill] = useState<{
    cityId?: string;
    category?: string;
  }>({});

  const handleOpenRegister = (prefills?: { cityId?: string; category?: string }) => {
    if (prefills) {
      setRegistrationPrefill(prefills);
    }
    setIsRegisterOpen(true);
  };

  const handleSelectCityForRegister = (cityId: string) => {
    handleOpenRegister({ cityId });
  };

  const handleSelectCategoryForRegister = (catName: string) => {
    handleOpenRegister({ category: catName });
  };

  return (
    <div className="min-h-screen bg-[#001433] text-white selection:bg-[#d4af37] selection:text-[#001a41]">
      {/* Universal Top Navigation Header */}
      <TopNavBar
        currentView={currentView}
        onViewChange={setCurrentView}
        onOpenRegister={() => handleOpenRegister()}
        selectedLang={selectedLang}
        onSelectLang={setSelectedLang}
      />

      {currentView === 'poster-tournament' ? (
        /* SCREEN 2: Official Poster & Tournament Screen (Image 3 / HTML 2) */
        <PosterScreenView
          onBackToPortal={() => setCurrentView('full-festival')}
          onSelectCity={(city) => setSelectedCity(city)}
          onOpenRegister={() => handleOpenRegister()}
        />
      ) : (
        /* SCREEN 1: Main Festival Portal (Image 1 / HTML 1) */
        <main className="w-full">
          {/* Hero Section */}
          <HeroSection
            onRegisterClick={() => handleOpenRegister()}
            onViewScheduleClick={() => {
              const el = document.getElementById('schedule');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onPosterClick={() => setCurrentView('poster-tournament')}
          />

          {/* The Road to the Grand Final Bento Grid */}
          <RoadToGrandFinal
            onSelectCity={(city) => setSelectedCity(city)}
            onOpenPosterModal={() => setIsPosterModalOpen(true)}
          />

          {/* Festival Highlights 4-Card Section */}
          <HighlightsSection
            onRegisterInterest={(title) => handleOpenRegister({ category: title })}
          />

          {/* Competitions Section */}
          <CompetitionsSection
            onSelectCategoryForRegister={handleSelectCategoryForRegister}
          />

          {/* Schedule & Tour Timetable */}
          <ScheduleSection />

          {/* Venues & Stages */}
          <VenuesSection onSelectCity={(city) => setSelectedCity(city)} />

          {/* Main Footer */}
          <Footer
            onOpenRegister={() => handleOpenRegister()}
            onViewPoster={() => setCurrentView('poster-tournament')}
          />
        </main>
      )}

      {/* City Detail Modal */}
      <CityDetailModal
        city={selectedCity}
        onClose={() => setSelectedCity(null)}
        onRegisterCity={handleSelectCityForRegister}
      />

      {/* Rising Star Quick Poster Lightbox Modal */}
      <RisingStarPosterModal
        isOpen={isPosterModalOpen}
        onClose={() => setIsPosterModalOpen(false)}
        onOpenFullPosterView={() => setCurrentView('poster-tournament')}
        onOpenRegister={() => handleOpenRegister()}
      />

      {/* Performer & Spectator Registration Modal */}
      <RegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        initialCityId={registrationPrefill.cityId}
        initialCategory={registrationPrefill.category}
      />
    </div>
  );
}
