import { useContext } from 'react';
import { CurrentUserContext } from '../contexts/CurrentUserContext';

export function useCurrentUser() {
  const context = useContext(CurrentUserContext);
  if (!context) {
    throw new Error('useCurrentUser debe usarse dentro de CurrentUserContext.Provider');
  }
  return context;
}