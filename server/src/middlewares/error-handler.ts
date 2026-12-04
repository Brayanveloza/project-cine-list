import type { ErrorRequestHandler } from 'express';
import mongoose from 'mongoose';
import { HTTP_STATUS, MESSAGES, MONGO_DUPLICATE_KEY_CODE } from '../config/constants';
import { HttpError } from '../errors/http-error';

interface DuplicateKeyError {
  code: number;
  keyPattern?: Record<string, unknown>;
}

const isDuplicateKeyError = (error: unknown): error is DuplicateKeyError =>
  typeof error === 'object' &&
  error !== null &&
  (error as DuplicateKeyError).code === MONGO_DUPLICATE_KEY_CODE;

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof HttpError) {
    res.status(error.status).json({ message: error.message });
    return;
  }

  if (isDuplicateKeyError(error)) {
    const message = error.keyPattern?.email ? MESSAGES.EMAIL_TAKEN : MESSAGES.DUPLICATE_ENTRY;
    res.status(HTTP_STATUS.CONFLICT).json({ message });
    return;
  }

  if (error instanceof mongoose.Error.ValidationError) {
    const [firstError] = Object.values(error.errors);
    res
      .status(HTTP_STATUS.BAD_REQUEST)
      .json({ message: firstError?.message ?? MESSAGES.INVALID_DATA });
    return;
  }

  if (error instanceof mongoose.Error.CastError) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ message: MESSAGES.INVALID_DATA });
    return;
  }

  if (error instanceof SyntaxError) {
    res.status(HTTP_STATUS.BAD_REQUEST).json({ message: MESSAGES.INVALID_JSON });
    return;
  }

  console.error(error);
  res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: MESSAGES.SERVER_ERROR });
};