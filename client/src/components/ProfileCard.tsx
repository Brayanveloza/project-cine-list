import { useState } from 'react';
import '../styles/profile-card.css';
import editIcon from '../images/edit-icon.svg';
import type { Profile } from '../types/profile';
import Avatar from './Avatar';
import EditAvatarModal from './EditAvatarModal';
import EditProfileModal from './EditProfileModal';

type ActiveModal = 'profile' | 'avatar' | null;

interface ProfileCardProps {
  profile: Profile;
  onUpdate: (changes: Partial<Profile>) => void;
}

function ProfileCard({ profile, onUpdate }: ProfileCardProps) {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const closeModal = () => setActiveModal(null);

  return (
    <section className="profile">
      <button
        className="profile__avatar-button"
        type="button"
        aria-label="Cambiar foto de perfil"
        onClick={() => setActiveModal('avatar')}
      >
        <Avatar className="profile__avatar" src={profile.avatar} alt="Foto de perfil" />
        <span className="profile__avatar-overlay">
          <img className="profile__avatar-icon" src={editIcon} alt="" />
        </span>
      </button>

      <div className="profile__info">
        <div className="profile__name-row">
          <h2 className="profile__name">{profile.name}</h2>
          <button
            className="profile__edit"
            type="button"
            aria-label="Editar perfil"
            onClick={() => setActiveModal('profile')}
          >
            <img src={editIcon} alt="" />
          </button>
        </div>
        <p className="profile__about">{profile.about}</p>
      </div>

      {activeModal === 'profile' && (
        <EditProfileModal profile={profile} onSave={onUpdate} onClose={closeModal} />
      )}
      {activeModal === 'avatar' && (
        <EditAvatarModal onSave={(avatar) => onUpdate({ avatar })} onClose={closeModal} />
      )}
    </section>
  );
}

export default ProfileCard;