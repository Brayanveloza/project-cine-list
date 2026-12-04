import { createContext } from 'react';

export type NoticeType = 'success' | 'error';

export interface Notice {
  type: NoticeType;
  text: string;
}

export interface NoticeContextValue {
  notice: Notice | null;
  showNotice: (type: NoticeType, text: string) => void;
  clearNotice: () => void;
}

export const NoticeContext = createContext<NoticeContextValue | null>(null);