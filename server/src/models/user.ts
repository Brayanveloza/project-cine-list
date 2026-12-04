import { Schema, model } from 'mongoose';
import validator from 'validator';
import { DEFAULT_USER, MESSAGES, USER_LIMITS } from '../config/constants';

export interface IUser {
  email: string;
  password: string;
  name: string;
  about: string;
  bio: string;
  avatar: string;
}

const userSchema = new Schema<IUser>({
  email: {
    type: String,
    required: [true, MESSAGES.MISSING_FIELDS],
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: (value: string) => validator.isEmail(value),
      message: MESSAGES.INVALID_EMAIL,
    },
  },
  password: {
    type: String,
    required: [true, MESSAGES.MISSING_FIELDS],
    select: false,
  },
  name: {
    type: String,
    required: [true, MESSAGES.NAME_REQUIRED],
    trim: true,
    minlength: [USER_LIMITS.NAME_MIN, MESSAGES.NAME_LENGTH],
    maxlength: [USER_LIMITS.NAME_MAX, MESSAGES.NAME_LENGTH],
  },
  about: {
    type: String,
    default: DEFAULT_USER.about,
    trim: true,
    minlength: [USER_LIMITS.ABOUT_MIN, MESSAGES.ABOUT_LENGTH],
    maxlength: [USER_LIMITS.ABOUT_MAX, MESSAGES.ABOUT_LENGTH],
  },
  bio: {
    type: String,
    default: DEFAULT_USER.bio,
    trim: true,
    maxlength: [USER_LIMITS.BIO_MAX, MESSAGES.BIO_LENGTH],
  },
  avatar: {
    type: String,
    default: '',
    trim: true,
    validate: {
      validator: (value: string) => value === '' || validator.isURL(value),
      message: MESSAGES.INVALID_AVATAR,
    },
  },
});

export const User = model<IUser>('User', userSchema);