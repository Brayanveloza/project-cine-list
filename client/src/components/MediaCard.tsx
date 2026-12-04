import type { ReactNode } from 'react';
import '../styles/media-card.css';
import type { MediaItem } from '../types/tmdb';
import Poster from './Poster';

interface MediaCardProps {
  item: MediaItem;
  actions?: ReactNode;
}

function MediaCard({ item, actions }: MediaCardProps) {
  return (
    <article className="media-card">
      <Poster title={item.title} posterUrl={item.posterUrl} />
      <div className="media-card__body">
        <h3 className="media-card__title">{item.title}</h3>
        <p className="media-card__meta">
          {item.year || 'Sin fecha'} · ★ {item.rating.toFixed(1)}
        </p>
        <p className="media-card__overview">{item.overview || 'Sin descripción.'}</p>
      </div>
      {actions && <div className="media-card__actions">{actions}</div>}
    </article>
  );
}

export default MediaCard;