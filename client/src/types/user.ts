import type { Profile } from './profile';

export interface User extends Profile {
  _id: string;
  email: string;
}