import { useEffect, useState } from 'react';
import { MESSAGES } from '../config/constants';
import type { CurrentUserContextValue } from '../contexts/CurrentUserContext';
import type { NoticeContextValue } from '../contexts/NoticeContext';
import type { Profile } from '../types/profile';
import type { User } from '../types/user';
import {
  ApiError,
  getCurrentUser,
  getToken,
  removeToken,
  saveToken,
  signIn as signInRequest,
  signUp as signUpRequest,
  updateCurrentUser,
} from '../utils/mainApi';

const getMessage = (error: unknown) => (error instanceof Error ? error.message : MESSAGES.SERVER_ERROR);

export function useAuth(showNotice: NoticeContextValue['showNotice']): CurrentUserContextValue {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState<boolean>(() => getToken() !== null);

  useEffect(() => {
    let isCancelled = false;

    if (getToken()) {
      getCurrentUser()
        .then((user) => {
          if (!isCancelled) setCurrentUser(user);
        })
        .catch((error: unknown) => {
          if (error instanceof ApiError && (error.status === 401 || error.status === 404)) {
            removeToken();
          } else if (!isCancelled) {
            showNotice('error', getMessage(error));
          }
        })
        .finally(() => {
          if (!isCancelled) setIsCheckingSession(false);
        });
    }

    return () => {
      isCancelled = true;
    };
  }, [showNotice]);

  const startSession = async (email: string, password: string) => {
    const { token } = await signInRequest({ email, password });
    saveToken(token);
    try {
      setCurrentUser(await getCurrentUser());
    } catch (error) {
      removeToken();
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    await startSession(email, password);
    showNotice('success', MESSAGES.SIGNED_IN);
  };

  const signUp = async (email: string, password: string, name: string) => {
    await signUpRequest({ email, password, name });
    await startSession(email, password);
    showNotice('success', MESSAGES.ACCOUNT_CREATED);
  };

  const signOut = () => {
    removeToken();
    setCurrentUser(null);
    showNotice('success', MESSAGES.SIGNED_OUT);
  };

  const updateProfile = async (changes: Partial<Profile>) => {
    try {
      setCurrentUser(await updateCurrentUser(changes));
      showNotice('success', MESSAGES.PROFILE_UPDATED);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        removeToken();
        setCurrentUser(null);
      }
      showNotice('error', getMessage(error));
    }
  };

  return { currentUser, isCheckingSession, signIn, signUp, signOut, updateProfile };
}