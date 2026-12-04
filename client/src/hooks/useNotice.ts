import { useContext } from 'react';
import { NoticeContext } from '../contexts/NoticeContext';

export function useNotice() {
  const context = useContext(NoticeContext);
  if (!context) {
    throw new Error('useNotice debe usarse dentro de NoticeContext.Provider');
  }
  return context;
}