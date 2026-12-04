import { useEffect, useRef } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import '../styles/modal.css';
import closeIcon from '../images/close.svg';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

function Modal({ title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="modal__content">
        <h2 id="modal-title" className="modal__title">
          {title}
        </h2>
        {children}
        <button className="modal__close" type="button" aria-label="Cerrar" onClick={onClose}>
          <img src={closeIcon} alt="" />
        </button>
      </div>
    </dialog>
  );
}

export default Modal;