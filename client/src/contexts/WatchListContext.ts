import { createContext } from 'react';
import type { EntryStatus, ListEntry } from '../types/entry';
import type { MediaItem } from '../types/tmdb';

export type WatchListStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface WatchListContextValue {
  entries: ListEntry[];
  loadStatus: WatchListStatus;
  getEntry: (entryId: string) => ListEntry | undefined;
  setStatus: (item: MediaItem, status: EntryStatus) => Promise<boolean>;
  updateNotes: (entryId: string, notes: string) => Promise<boolean>;
  removeEntry: (entryId: string) => Promise<boolean>;
}

export const WatchListContext = createContext<WatchListContextValue | null>(null);