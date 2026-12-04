import type { RequestHandler } from 'express';
import { HTTP_STATUS, MESSAGES } from '../config/constants';
import { HttpError } from '../errors/http-error';

export const notFound: RequestHandler = (_req, _res, next) => {
  next(new HttpError(HTTP_STATUS.NOT_FOUND, MESSAGES.ROUTE_NOT_FOUND));
};