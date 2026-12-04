import { createContext } from 'react';
import type { Profile } from '../types/profile';
import type { User } from '../types/user';

export interface CurrentUserContextValue {
  currentUser: User | null;
  isCheckingSession: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
  updateProfile: (changes: Partial<Profile>) => Promise<void>;
}

export const CurrentUserContext = createContext<CurrentUserContextValue | null>(null);