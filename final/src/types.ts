
export type ViewType = 'landing' | 'schedule' | 'legend' | 'sponsors' | 'privacy' | 'terms';
export type Language = 'en' | 'lt';

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
}

export interface EventSchedule {
  time: string;
  activity: string;
  location: string;
}
