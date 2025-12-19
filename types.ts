export interface TimelineEvent {
  id: number;
  date: string;
  title: string;
  description: string;
  image?: string;
  icon?: 'heart' | 'map' | 'ring' | 'star'; 
}

export interface MemoryPhoto {
  id: number;
  url: string;
  caption: string;
  aspectRatio?: string; // e.g., 'aspect-square', 'aspect-video', 'aspect-[3/4]'
}

export interface CountdownTime {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}