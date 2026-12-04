import '../styles/status-badge.css';
import { ENTRY_STATUSES } from '../config/constants';
import type { EntryStatus } from '../types/entry';

interface StatusBadgeProps {
  status: EntryStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const label = ENTRY_STATUSES.find(({ id }) => id === status)?.label ?? status;
  return <span className={`status-badge status-badge_${status}`}>{label}</span>;
}

export default StatusBadge;