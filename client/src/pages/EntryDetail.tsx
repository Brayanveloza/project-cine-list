import { Link, useNavigate, useParams } from 'react-router-dom';
import '../styles/entry.css';
import EmptyState from '../components/EmptyState';
import EntryNotes from '../components/EntryNotes';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import Poster from '../components/Poster';
import StatusSelector from '../components/StatusSelector';
import { MESSAGES } from '../config/constants';
import { useWatchListContext } from '../hooks/useWatchListContext';
import type { ListEntry } from '../types/entry';

interface EntryDetailContentProps {
  entry: ListEntry;
}

function EntryDetailContent({ entry }: EntryDetailContentProps) {
  const { setStatus, updateNotes, removeEntry } = useWatchListContext();
  const navigate = useNavigate();

  const handleRemove = async () => {
    const isRemoved = await removeEntry(entry.entryId);
    if (isRemoved) navigate('/my-list');
  };

  return (
    <section>
      <Link className="entry__back" to="/my-list">
        ← Volver a mi lista
      </Link>

      <div className="entry__layout">
        <article className="entry__media">
          <Poster title={entry.title} posterUrl={entry.posterUrl} />
          <div className="entry__info">
            <h1 className="entry__title">{entry.title}</h1>
            <p className="entry__meta">
              {entry.year || 'Sin fecha'} · ★ {entry.rating.toFixed(1)}
            </p>
            <h2 className="entry__subtitle">Descripción</h2>
            <p className="entry__overview">{entry.overview || 'Sin descripción.'}</p>
          </div>
        </article>

        <div className="entry__panel">
          <section className="entry__section">
            <h2 className="entry__heading">Estado</h2>
            <StatusSelector value={entry.status} onChange={(status) => setStatus(entry, status)} />
          </section>

          <EntryNotes
            notes={entry.notes}
            onSave={(notes) => updateNotes(entry.entryId, notes)}
          />

          <button className="button button_secondary" type="button" onClick={handleRemove}>
            Quitar de mi lista
          </button>
        </div>
      </div>
    </section>
  );
}

function EntryDetail() {
  const { entryId } = useParams();
  const { getEntry, loadStatus } = useWatchListContext();
  const entry = entryId ? getEntry(entryId) : undefined;

  if (loadStatus === 'loading') return <Loader />;
  if (loadStatus === 'error') return <ErrorMessage message={MESSAGES.LIST_LOAD_ERROR} />;

  if (!entry) {
    return (
      <section>
        <EmptyState message={MESSAGES.ENTRY_NOT_FOUND} />
        <Link to="/my-list">Volver a mi lista</Link>
      </section>
    );
  }

  return <EntryDetailContent key={entry.entryId} entry={entry} />;
}

export default EntryDetail;