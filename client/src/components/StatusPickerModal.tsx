import '../styles/status-selector.css';
import type { EntryStatus } from '../types/entry';
import Modal from './Modal';
import StatusSelector from './StatusSelector';

interface StatusPickerModalProps {
  title: string;
  currentStatus?: EntryStatus;
  onSelect: (status: EntryStatus) => void;
  onRemove: () => void;
  onClose: () => void;
}

function StatusPickerModal({
  title,
  currentStatus,
  onSelect,
  onRemove,
  onClose,
}: StatusPickerModalProps) {
  const handleSelect = (status: EntryStatus) => {
    onSelect(status);
    onClose();
  };

  const handleRemove = () => {
    onRemove();
    onClose();
  };

  return (
    <Modal title={title} onClose={onClose}>
      <div className="status-modal">
        <StatusSelector value={currentStatus} onChange={handleSelect} />
        {currentStatus && (
          <button className="button button_secondary" type="button" onClick={handleRemove}>
            Quitar de mi lista
          </button>
        )}
      </div>
    </Modal>
  );
}

export default StatusPickerModal;