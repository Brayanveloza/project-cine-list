import { useState } from 'react';
import type { FormEvent } from 'react';
import '../styles/entry-notes.css';
import { MESSAGES, NOTES_MAX_LENGTH } from '../config/constants';
import editIcon from '../images/edit-icon.svg';

interface EntryNotesProps {
  notes: string;
  onSave: (notes: string) => Promise<boolean>;
}

function EntryNotes({ notes, onSave }: EntryNotesProps) {
  const [draft, setDraft] = useState(notes);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const showForm = isEditing || notes === '';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedDraft = draft.trim();
    if (trimmedDraft === '') return;

    setIsSaving(true);
    const isOk = await onSave(trimmedDraft);
    setIsSaving(false);

    if (isOk) {
      setDraft(trimmedDraft);
      setIsEditing(false);
      setIsSaved(true);
    }
  };

  const handleEdit = () => {
    setDraft(notes);
    setIsSaved(false);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraft(notes);
    setIsEditing(false);
  };

  return (
    <section className="entry__section">
      <div className="entry-notes__header">
        <h2 className="entry__heading">Mis notas</h2>
        {!showForm && (
          <button
            className="entry-notes__edit"
            type="button"
            aria-label="Editar notas"
            onClick={handleEdit}
          >
            <img src={editIcon} alt="" />
          </button>
        )}
      </div>

      {showForm ? (
        <form className="form" onSubmit={handleSubmit}>
          <label className="visually-hidden" htmlFor="entry-notes">
            Mis notas
          </label>
          <textarea
            id="entry-notes"
            className="form__input form__textarea"
            placeholder="Escribe qué te pareció, qué escena te marcó..."
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            rows={8}
            maxLength={NOTES_MAX_LENGTH}
            required
          />
          <div className="entry-notes__actions">
            <button className="button" type="submit" disabled={isSaving}>
              {isSaving ? MESSAGES.SAVING : 'Guardar notas'}
            </button>
            {notes !== '' && (
              <button className="button button_secondary" type="button" onClick={handleCancel}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      ) : (
        <>
          <blockquote className="entry-notes__text">{notes}</blockquote>
          {isSaved && (
            <p className="entry-notes__saved" role="status">
              {MESSAGES.NOTES_SAVED}
            </p>
          )}
        </>
      )}
    </section>
  );
}

export default EntryNotes;