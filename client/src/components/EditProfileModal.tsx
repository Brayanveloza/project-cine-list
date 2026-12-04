import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Profile } from '../types/profile';
import Modal from './Modal';

interface EditProfileModalProps {
  profile: Profile;
  onSave: (changes: Pick<Profile, 'name' | 'about'>) => void;
  onClose: () => void;
}

function EditProfileModal({ profile, onSave, onClose }: EditProfileModalProps) {
  const [name, setName] = useState(profile.name);
  const [about, setAbout] = useState(profile.about);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedAbout = about.trim();
    if (trimmedName === '' || trimmedAbout === '') return;
    onSave({ name: trimmedName, about: trimmedAbout });
    onClose();
  };

  return (
    <Modal title="Editar perfil" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="profile-name">
          Nombre
        </label>
        <input
          id="profile-name"
          className="form__input"
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(event) => setName(event.target.value)}
          minLength={2}
          maxLength={40}
          required
        />
        <label className="visually-hidden" htmlFor="profile-about">
          Descripción
        </label>
        <input
          id="profile-about"
          className="form__input"
          type="text"
          placeholder="Profesión o apodo"
          value={about}
          onChange={(event) => setAbout(event.target.value)}
          minLength={2}
          maxLength={60}
          required
        />
        <button className="button" type="submit">
          Guardar
        </button>
      </form>
    </Modal>
  );
}

export default EditProfileModal;