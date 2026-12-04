import { isValidObjectId } from 'mongoose';
import { HTTP_STATUS, MESSAGES } from '../config/constants';
import { HttpError } from '../errors/http-error';
import { Entry } from '../models/entry';
import type { EntryCategory, EntryStatus, IEntry } from '../models/entry';
import { asyncHandler } from '../utils/async-handler';
import { toPublicEntry } from '../utils/public-entry';

const findOwnedEntry = async (entryId: string, userId: string) => {
  if (!isValidObjectId(entryId)) {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, MESSAGES.INVALID_DATA);
  }

  const entry = await Entry.findById(entryId);
  if (!entry) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, MESSAGES.ENTRY_NOT_FOUND);
  }
  if (entry.owner.toString() !== userId) {
    throw new HttpError(HTTP_STATUS.FORBIDDEN, MESSAGES.FORBIDDEN);
  }

  return entry;
};

export const getEntries = asyncHandler(async (_req, res) => {
  const entries = await Entry.find({ owner: res.locals.userId }).sort({ createdAt: -1 });
  res.json(entries.map((entry) => toPublicEntry(entry)));
});

export const createEntry = asyncHandler(async (req, res) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const { tmdbId, mediaType, title, status } = body;

  if (
    typeof tmdbId !== 'number' ||
    typeof mediaType !== 'string' ||
    typeof title !== 'string' ||
    title.trim() === '' ||
    typeof status !== 'string'
  ) {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, MESSAGES.MISSING_FIELDS);
  }

  const entry = await Entry.create({
    owner: res.locals.userId,
    tmdbId,
    mediaType: mediaType as IEntry['mediaType'],
    title,
    category: typeof body.category === 'string' ? (body.category as EntryCategory) : undefined,
    status: status as EntryStatus,
    posterUrl: typeof body.posterUrl === 'string' ? body.posterUrl : null,
    overview: typeof body.overview === 'string' ? body.overview : '',
    year: typeof body.year === 'string' ? body.year : '',
    rating: typeof body.rating === 'number' ? body.rating : 0,
    notes: typeof body.notes === 'string' ? body.notes : '',
  });

  res.status(HTTP_STATUS.CREATED).json(toPublicEntry(entry));
});

export const updateEntry = asyncHandler(async (req, res) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const { status, notes } = body;

  if (typeof status !== 'string' && typeof notes !== 'string') {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, MESSAGES.MISSING_FIELDS);
  }

  const entry = await findOwnedEntry(String(req.params.id), res.locals.userId);

  if (typeof status === 'string') {
    entry.status = status as EntryStatus;
  }
  if (typeof notes === 'string') {
    entry.notes = notes.trim();
  }
  await entry.save();

  res.json(toPublicEntry(entry));
});

export const deleteEntry = asyncHandler(async (req, res) => {
  const entry = await findOwnedEntry(String(req.params.id), res.locals.userId);
  await entry.deleteOne();
  res.json(toPublicEntry(entry));
});