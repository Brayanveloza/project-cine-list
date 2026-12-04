import type { Types } from 'mongoose';
import type { IUser } from '../models/user';

type PublicUserSource = Pick<IUser, 'email' | 'name' | 'about' | 'bio' | 'avatar'> & {
  _id: Types.ObjectId;
};

export const toPublicUser = (user: PublicUserSource) => ({
  _id: user._id,
  email: user.email,
  name: user.name,
  about: user.about,
  bio: user.bio,
  avatar: user.avatar,
});