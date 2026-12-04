import { useState } from 'react';
import '../styles/about.css';
import editIcon from '../images/edit-icon.svg';
import EditBioModal from './EditBioModal';

interface AboutMeProps {
  bio: string;
  onSave: (bio: string) => void;
}

function AboutMe({ bio, onSave }: AboutMeProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <article className="about__block">
      <div className="about__block-header">
        <h2 className="about__subtitle">Sobre mí</h2>
        <button
          className="about__edit"
          type="button"
          aria-label="Editar sobre mí"
          onClick={() => setIsModalOpen(true)}
        >
          <img src={editIcon} alt="" />
        </button>
      </div>
      <p className="about__text">{bio}</p>

      {isModalOpen && (
        <EditBioModal bio={bio} onSave={onSave} onClose={() => setIsModalOpen(false)} />
      )}
    </article>
  );
}

export default AboutMe;