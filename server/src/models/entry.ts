import { Schema, model } from 'mongoose';
import type { Types } from 'mongoose';
import validator from 'validator';
import {
  ENTRY_CATEGORIES,
  ENTRY_LIMITS,
  ENTRY_STATUSES,
  MEDIA_TYPES,
  MESSAGES,
} from '../config/constants';

export type EntryStatus = (typeof ENTRY_STATUSES)[number];
export type MediaType = (typeof MEDIA_TYPES)[number];
export type EntryCategory = (typeof ENTRY_CATEGORIES)[number];

export interface IEntry {
  owner: Types.ObjectId;
  tmdbId: number;
  mediaType: MediaType;
  category: EntryCategory;
  title: string;
  posterUrl: string | null;
  overview: string;
  year: string;
  rating: number;
  status: EntryStatus;
  notes: string;
}

const entrySchema = new Schema<IEntry>(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, MESSAGES.MISSING_FIELDS],
    },
    tmdbId: {
      type: Number,
      required: [true, MESSAGES.MISSING_FIELDS],
    },
    mediaType: {
      type: String,
      required: [true, MESSAGES.MISSING_FIELDS],
      enum: { values: [...MEDIA_TYPES], message: MESSAGES.INVALID_MEDIA_TYPE },
    },
    category: {
      type: String,
      enum: { values: [...ENTRY_CATEGORIES], message: MESSAGES.INVALID_CATEGORY },
      default(this: IEntry): EntryCategory {
        return this.mediaType === 'movie' ? 'movie' : 'series';
      },
    },
    title: {
      type: String,
      required: [true, MESSAGES.MISSING_FIELDS],
      trim: true,
      maxlength: [ENTRY_LIMITS.TITLE_MAX, MESSAGES.TITLE_LENGTH],
    },
    posterUrl: {
      type: String,
      default: null,
      maxlength: [ENTRY_LIMITS.POSTER_MAX, MESSAGES.INVALID_DATA],
      validate: {
        validator: (value: string | null) => value === null || validator.isURL(value),
        message: MESSAGES.INVALID_DATA,
      },
    },
    overview: {
      type: String,
      default: '',
      maxlength: [ENTRY_LIMITS.OVERVIEW_MAX, MESSAGES.INVALID_DATA],
    },
    year: {
      type: String,
      default: '',
      maxlength: [ENTRY_LIMITS.YEAR_MAX, MESSAGES.INVALID_DATA],
    },
    rating: {
      type: Number,
      default: 0,
      min: [ENTRY_LIMITS.RATING_MIN, MESSAGES.INVALID_DATA],
      max: [ENTRY_LIMITS.RATING_MAX, MESSAGES.INVALID_DATA],
    },
    status: {
      type: String,
      required: [true, MESSAGES.MISSING_FIELDS],
      enum: { values: [...ENTRY_STATUSES], message: MESSAGES.INVALID_STATUS },
    },
    notes: {
      type: String,
      default: '',
      trim: true,
      maxlength: [ENTRY_LIMITS.NOTES_MAX, MESSAGES.NOTES_LENGTH],
    },
  },
  { timestamps: true },
);

entrySchema.index({ owner: 1, tmdbId: 1, mediaType: 1 }, { unique: true });

export const Entry = model<IEntry>('Entry', entrySchema);