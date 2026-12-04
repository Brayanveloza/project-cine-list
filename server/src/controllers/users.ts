import { HTTP_STATUS, MESSAGES } from '../config/constants';
import { HttpError } from '../errors/http-error';
import { User } from '../models/user';
import { asyncHandler } from '../utils/async-handler';
import { toPublicUser } from '../utils/public-user';

const EDITABLE_FIELDS = ['name', 'about', 'bio', 'avatar'] as const;
type EditableField = (typeof EDITABLE_FIELDS)[number];

export const getCurrentUser = asyncHandler(async (_req, res) => {
  const user = await User.findById(res.locals.userId);
  if (!user) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, MESSAGES.USER_NOT_FOUND);
  }
  res.json(toPublicUser(user));
});

export const updateCurrentUser = asyncHandler(async (req, res) => {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const changes: Partial<Record<EditableField, string>> = {};

  for (const field of EDITABLE_FIELDS) {
    const value = body[field];
    if (typeof value === 'string') {
      changes[field] = value.trim();
    }
  }

  if (Object.keys(changes).length === 0) {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, MESSAGES.MISSING_FIELDS);
  }

  const user = await User.findByIdAndUpdate(res.locals.userId, changes, {
    new: true,
    runValidators: true,
  });
  if (!user) {
    throw new HttpError(HTTP_STATUS.NOT_FOUND, MESSAGES.USER_NOT_FOUND);
  }

  res.json(toPublicUser(user));
});