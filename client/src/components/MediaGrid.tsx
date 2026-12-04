import type { ReactNode } from 'react';
import '../styles/media-grid.css';
import type { MediaItem } from '../types/tmdb';
import MediaCard from './MediaCard';

interface MediaGridProps {
  items: MediaItem[];
  renderActions?: (item: MediaItem) => ReactNode;
}

function MediaGrid({ items, renderActions }: MediaGridProps) {
  return (
    <ul className="media-grid">
      {items.map((item) => (
        <li key={item.id}>
          <MediaCard item={item} actions={renderActions?.(item)} />
        </li>
      ))}
    </ul>
  );
}

export default MediaGrid;