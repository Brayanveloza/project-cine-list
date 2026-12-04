import '../styles/status-selector.css';
import { ENTRY_STATUSES } from '../config/constants';
import type { EntryStatus } from '../types/entry';

interface StatusSelectorProps {
  value?: EntryStatus;
  onChange: (status: EntryStatus) => void;
}

function StatusSelector({ value, onChange }: StatusSelectorProps) {
  return (
    <div className="status-selector" role="group" aria-label="Estado">
      {ENTRY_STATUSES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={
            value === id
              ? 'status-selector__option status-selector__option_active'
              : 'status-selector__option'
          }
          aria-pressed={value === id}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default StatusSelector;