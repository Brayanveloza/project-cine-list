import type { RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { HTTP_STATUS, MESSAGES } from '../config/constants';
import { JWT_SECRET } from '../config/env';
import { HttpError } from '../errors/http-error';

const BEARER_PREFIX = 'Bearer ';

const getUserIdFromToken = (token: string): string | null => {
  try {
    const payload = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    return typeof payload === 'object' && typeof payload._id === 'string' ? payload._id : null;
  } catch {
    return null;
  }
};

export const auth: RequestHandler = (req, res, next) => {
  const header = req.headers.authorization;
  const userId = header?.startsWith(BEARER_PREFIX)
    ? getUserIdFromToken(header.slice(BEARER_PREFIX.length))
    : null;

  if (!userId) {
    next(new HttpError(HTTP_STATUS.UNAUTHORIZED, MESSAGES.UNAUTHORIZED));
    return;
  }

  res.locals.userId = userId;
  next();
};