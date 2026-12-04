import { useState } from 'react';
import '../styles/media-grid.css';
import '../styles/my-list.css';
import Dropdown from '../components/Dropdown';
import EmptyState from '../components/EmptyState';
import EntryCard from '../components/EntryCard';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import Tabs from '../components/Tabs';
import { CATEGORY_FILTERS, LIST_FILTERS, MESSAGES } from '../config/constants';
import { useWatchListContext } from '../hooks/useWatchListContext';
import type { CategoryFilter, ListFilter } from '../types/entry';

function MyList() {
  const { entries, loadStatus } = useWatchListContext();
  const [statusFilter, setStatusFilter] = useState<ListFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  const visibleEntries = entries.filter(
    (entry) =>
      (statusFilter === 'all' || entry.status === statusFilter) &&
      (categoryFilter === 'all' || entry.category === categoryFilter),
  );

  return (
    <section>
      <h1 className="my-list__title">Mi lista</h1>
      <div className="my-list__toolbar">
        <Tabs
          options={LIST_FILTERS}
          value={statusFilter}
          label="Filtrar por estado"
          onChange={setStatusFilter}
        />
        <Dropdown options={CATEGORY_FILTERS} value={categoryFilter} onChange={setCategoryFilter} />
      </div>

      {loadStatus === 'loading' && <Loader />}
      {loadStatus === 'error' && <ErrorMessage message={MESSAGES.LIST_LOAD_ERROR} />}
      {loadStatus === 'ready' && entries.length === 0 && (
        <EmptyState message={MESSAGES.EMPTY_LIST} />
      )}
      {loadStatus === 'ready' && entries.length > 0 && visibleEntries.length === 0 && (
        <EmptyState message={MESSAGES.EMPTY_FILTER} />
      )}
      {loadStatus === 'ready' && visibleEntries.length > 0 && (
        <ul className="media-grid">
          {visibleEntries.map((entry) => (
            <li key={entry.entryId}>
              <EntryCard entry={entry} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MyList;