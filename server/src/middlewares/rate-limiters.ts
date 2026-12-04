import { rateLimit } from 'express-rate-limit';
import { AUTH_RATE_LIMIT, MESSAGES } from '../config/constants';

export const authLimiter = rateLimit({
  windowMs: AUTH_RATE_LIMIT.WINDOW_MS,
  limit: AUTH_RATE_LIMIT.MAX_REQUESTS,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: MESSAGES.TOO_MANY_REQUESTS },
});