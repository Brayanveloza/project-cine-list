import { useCallback, useState } from 'react';
import type { Notice, NoticeContextValue, NoticeType } from '../contexts/NoticeContext';

export function useNoticeState(): NoticeContextValue {
  const [notice, setNotice] = useState<Notice | null>(null);

  const showNotice = useCallback((type: NoticeType, text: string) => {
    setNotice({ type, text });
  }, []);

  const clearNotice = useCallback(() => setNotice(null), []);

  return { notice, showNotice, clearNotice };
}