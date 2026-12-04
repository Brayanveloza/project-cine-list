import { useState } from 'react';
import type { FormEvent } from 'react';
import Modal from './Modal';

interface EditBioModalProps {
  bio: string;
  onSave: (bio: string) => void;
  onClose: () => void;
}

function EditBioModal({ bio, onSave, onClose }: EditBioModalProps) {
  const [text, setText] = useState(bio);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedText = text.trim();
    if (trimmedText === '') return;
    onSave(trimmedText);
    onClose();
  };

  return (
    <Modal title="Editar sobre mí" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="profile-bio">
          Sobre mí
        </label>
        <textarea
          id="profile-bio"
          className="form__input form__textarea"
          placeholder="Cuéntanos sobre ti"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={6}
          minLength={10}
          maxLength={500}
          required
        />
        <button className="button" type="submit">
          Guardar
        </button>
      </form>
    </Modal>
  );
}

export default EditBioModal;