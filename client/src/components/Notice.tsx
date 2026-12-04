import { useEffect } from 'react';
import '../styles/notice.css';
import { NOTICE_DURATION_MS } from '../config/constants';
import { useNotice } from '../hooks/useNotice';

function Notice() {
  const { notice, clearNotice } = useNotice();

  useEffect(() => {
    const timerId = notice ? window.setTimeout(clearNotice, NOTICE_DURATION_MS) : undefined;
    return () => window.clearTimeout(timerId);
  }, [notice, clearNotice]);

  if (!notice) return null;

  return (
    <p
      className={`notice notice_${notice.type}`}
      role={notice.type === 'error' ? 'alert' : 'status'}
    >
      {notice.text}
    </p>
  );
}

export default Notice;