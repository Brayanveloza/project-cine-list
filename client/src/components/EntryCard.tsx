import { Link } from 'react-router-dom';
import '../styles/entry-card.css';
import type { ListEntry } from '../types/entry';
import Poster from './Poster';
import StatusBadge from './StatusBadge';

interface EntryCardProps {
  entry: ListEntry;
}

function EntryCard({ entry }: EntryCardProps) {
  return (
    <Link className="entry-card" to={`/my-list/${entry.entryId}`}>
      <Poster title={entry.title} posterUrl={entry.posterUrl} />
      <div className="entry-card__body">
        <h3 className="entry-card__title">{entry.title}</h3>
        <p className="entry-card__meta">{entry.year || 'Sin fecha'}</p>
        <StatusBadge status={entry.status} />
      </div>
    </Link>
  );
}

export default EntryCard;