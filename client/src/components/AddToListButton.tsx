import { useState } from 'react';
import '../styles/add-to-list.css';
import { useWatchListContext } from '../hooks/useWatchListContext';
import type { MediaItem } from '../types/tmdb';
import { getEntryId } from '../utils/entries';
import StatusBadge from './StatusBadge';
import StatusPickerModal from './StatusPickerModal';

interface AddToListButtonProps {
  item: MediaItem;
}

function AddToListButton({ item }: AddToListButtonProps) {
  const { getEntry, setStatus, removeEntry, loadStatus } = useWatchListContext();
  const [isOpen, setIsOpen] = useState(false);
  const entryId = getEntryId(item);
  const entry = getEntry(entryId);
  

  return (
    <>
      <button
        className="button button_secondary add-to-list"
        type="button"
        disabled={loadStatus === 'loading'}
        onClick={() => setIsOpen(true)}
      >
        {entry ? <StatusBadge status={entry.status} /> : '+ Mi lista'}
      </button>

      {isOpen && (
        <StatusPickerModal
          title={item.title}
          currentStatus={entry?.status}
          onSelect={(status) => setStatus(item, status)}
          onRemove={() => removeEntry(entryId)}
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

export default AddToListButton;