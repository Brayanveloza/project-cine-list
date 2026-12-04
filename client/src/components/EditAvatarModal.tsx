import { useState } from 'react';
import type { FormEvent } from 'react';
import Modal from './Modal';

interface EditAvatarModalProps {
  onSave: (avatarUrl: string) => void;
  onClose: () => void;
}

function EditAvatarModal({ onSave, onClose }: EditAvatarModalProps) {
  const [avatarUrl, setAvatarUrl] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(avatarUrl.trim());
    onClose();
  };

  return (
    <Modal title="Actualizar foto" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="avatar-url">
          Enlace de la imagen
        </label>
        <input
          id="avatar-url"
          className="form__input"
          type="url"
          placeholder="Enlace a la imagen (https://...)"
          value={avatarUrl}
          onChange={(event) => setAvatarUrl(event.target.value)}
          required
        />
        <button className="button" type="submit">
          Guardar
        </button>
      </form>
    </Modal>
  );
}

export default EditAvatarModal;