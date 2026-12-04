import type { Category, MediaItem } from './tmdb';

export type EntryStatus = 'liked' | 'pending' | 'disliked';
export type ListFilter = EntryStatus | 'all';
export type CategoryFilter = Category | 'all';

export interface ListEntry extends MediaItem {
  _id: string;
  entryId: string;
  status: EntryStatus;
  notes: string;
}

export interface ApiEntry {
  _id: string;
  tmdbId: number;
  mediaType: MediaItem['mediaType'];
  category: Category;
  title: string;
  posterUrl: string | null;
  overview: string;
  year: string;
  rating: number;
  status: EntryStatus;
  notes: string;
}

export type NewEntryData = Omit<ApiEntry, '_id' | 'notes'>;