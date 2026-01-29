export interface Album {
  id: string;
  title: string;
  year: string;
  coverUrl: string;
  tracks: string[];
  streamingLink: string;
}

export interface TourDate {
  id: string;
  date: string;
  city: string;
  venue: string;
  status: 'Available' | 'Sold Out' | 'Few Left';
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export enum GenerationState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}