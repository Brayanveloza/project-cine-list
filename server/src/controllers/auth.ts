import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {
  AVATAR_BASE_URL,
  BCRYPT_ROUNDS,
  HTTP_STATUS,
  MESSAGES,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  TOKEN_TTL_SECONDS,
} from '../config/constants';
import { JWT_SECRET } from '../config/env';
import { HttpError } from '../errors/http-error';
import { User } from '../models/user';
import { asyncHandler } from '../utils/async-handler';
import { toPublicUser } from '../utils/public-user';

interface AuthBody {
  email?: unknown;
  password?: unknown;
  name?: unknown;
}

const readCredentials = (body: AuthBody) => {
  const { email, password } = body;
  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    email.trim() === '' ||
    password === ''
  ) {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, MESSAGES.MISSING_FIELDS);
  }
  return { email: email.trim().toLowerCase(), password };
};

const readName = (body: AuthBody) => {
  const { name } = body;
  if (typeof name !== 'string' || name.trim() === '') {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, MESSAGES.NAME_REQUIRED);
  }
  return name.trim();
};

export const signup = asyncHandler(async (req, res) => {
  const body = (req.body ?? {}) as AuthBody;
  const { email, password } = readCredentials(body);
  const name = readName(body);

  if (password.length < PASSWORD_MIN_LENGTH || password.length > PASSWORD_MAX_LENGTH) {
    throw new HttpError(HTTP_STATUS.BAD_REQUEST, MESSAGES.PASSWORD_LENGTH);
  }

  const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const avatar = `${AVATAR_BASE_URL}?seed=${randomUUID()}`;
  const user = await User.create({ email, password: hashedPassword, name, avatar });

  res.status(HTTP_STATUS.CREATED).json(toPublicUser(user));
});

export const signin = asyncHandler(async (req, res) => {
  const { email, password } = readCredentials((req.body ?? {}) as AuthBody);

  const user = await User.findOne({ email }).select('+password');
  const isPasswordValid = user ? await bcrypt.compare(password, user.password) : false;

  if (!user || !isPasswordValid) {
    throw new HttpError(HTTP_STATUS.UNAUTHORIZED, MESSAGES.INVALID_CREDENTIALS);
  }

  const token = jwt.sign({ _id: user._id.toString() }, JWT_SECRET, {
    expiresIn: TOKEN_TTL_SECONDS,
  });

  res.json({ token });
});