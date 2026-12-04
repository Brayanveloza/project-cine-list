import type { ApiEntry, ListEntry } from '../types/entry';
import type { MediaItem } from '../types/tmdb';

export const getEntryId = (item: Pick<MediaItem, 'id' | 'mediaType'>) =>
  `${item.mediaType}-${item.id}`;

export const toListEntry = (entry: ApiEntry): ListEntry => ({
  _id: entry._id,
  entryId: getEntryId({ id: entry.tmdbId, mediaType: entry.mediaType }),
  id: entry.tmdbId,
  mediaType: entry.mediaType,
  category: entry.category,
  title: entry.title,
  posterUrl: entry.posterUrl,
  overview: entry.overview,
  year: entry.year,
  rating: entry.rating,
  status: entry.status,
  notes: entry.notes,
});