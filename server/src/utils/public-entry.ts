import type { Types } from 'mongoose';
import type { IEntry } from '../models/entry';

type PublicEntrySource = Pick<
  IEntry,
  'tmdbId' | 'mediaType' | 'title' | 'posterUrl' | 'overview' | 'year' | 'rating' | 'status' | 'notes' | 'category'
> & { _id: Types.ObjectId };

export const toPublicEntry = (entry: PublicEntrySource) => ({
  _id: entry._id,
  tmdbId: entry.tmdbId,
  mediaType: entry.mediaType,
  title: entry.title,
  posterUrl: entry.posterUrl,
  overview: entry.overview,
  year: entry.year,
  rating: entry.rating,
  status: entry.status,
  notes: entry.notes,
  category: entry.category,
});