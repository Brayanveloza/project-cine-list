import { useContext } from 'react';
import { WatchListContext } from '../contexts/WatchListContext';

export function useWatchListContext() {
  const context = useContext(WatchListContext);
  if (!context) {
    throw new Error('useWatchListContext debe usarse dentro de WatchListContext.Provider');
  }
  return context;
}