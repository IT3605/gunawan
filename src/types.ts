export interface CityRound {
  id: string;
  city: string;
  country: string;
  flag: string;
  dates: string;
  regionType: string;
  venue: string;
  capacity: string;
  description: string;
  highlights: string[];
  qualifierSpots: number;
  isOpenForRegistration: boolean;
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  details: string;
  features: string[];
}

export interface CompetitionCategory {
  id: string;
  name: string;
  discipline: 'Dance' | 'Music' | 'Cultural Fusion';
  ageDivisions: string[];
  maxDuration: string;
  prizePool: string;
  criteria: string[];
  description: string;
  icon: string;
}

export interface ScheduleEvent {
  id: string;
  roundId: string;
  city: string;
  date: string;
  time: string;
  title: string;
  location: string;
  type: 'Qualifier' | 'Masterclass' | 'Ceremony' | 'Showcase' | 'Cultural Tour';
}

export type ViewMode = 'full-festival' | 'poster-tournament';
