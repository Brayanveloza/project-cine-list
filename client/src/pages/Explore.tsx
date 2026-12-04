import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import '../styles/explore.css';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import MediaGrid from '../components/MediaGrid';
import { CATEGORIES, MESSAGES } from '../config/constants';
import type { Category, MediaItem } from '../types/tmdb';
import { fetchMedia } from '../utils/tmdbApi';
import AddToListButton from '../components/AddToListButton';
import Tabs from '../components/Tabs';
import { useCurrentUser } from '../hooks/useCurrentUser';

function Explore() {
  const { currentUser } = useCurrentUser();
  const [category, setCategory] = useState<Category>('movie');
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<MediaItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    fetchMedia(category, page, query)
      .then((data) => {
        if (isCancelled) return;
        setItems((previous) =>
          page === 1
            ? data.items
            : [
                ...previous,
                ...data.items.filter((item) => !previous.some((old) => old.id === item.id)),
              ],
        );
        setTotalPages(data.totalPages);
      })
      .catch(() => {
        if (!isCancelled) setError(MESSAGES.LOAD_ERROR);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [category, query, page]);

  const resetList = () => {
    setItems([]);
    setPage(1);
    setTotalPages(0);
    setError(null);
    setIsLoading(true);
  };

  const handleCategoryChange = (nextCategory: Category) => {
    if (nextCategory === category) return;
    resetList();
    setCategory(nextCategory);
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchInput.trim();
    if (trimmed === '' || trimmed === query) return;
    resetList();
    setQuery(trimmed);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    if (query === '') return;
    resetList();
    setQuery('');
  };

  const handleLoadMore = () => {
    setIsLoading(true);
    setPage((previous) => previous + 1);
  };

  const isEmpty = !isLoading && !error && items.length === 0;
  const canLoadMore = !isLoading && !error && page < totalPages;

  return (
    <section className="explore">
      <h1 className="explore__title">Explorar</h1>

      <div className="explore__toolbar">
<Tabs options={CATEGORIES} value={category} label="Categoría" onChange={handleCategoryChange} />

        <form className="explore__search" role="search" onSubmit={handleSearch}>
          <label className="visually-hidden" htmlFor="search">
            Buscar título
          </label>
          <input
            id="search"
            className="explore__input"
            type="search"
            placeholder="Buscar por título"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            required
          />
          <button className="button" type="submit">
            Buscar
          </button>
          {query !== '' && (
            <button className="button button_secondary" type="button" onClick={handleClearSearch}>
              Limpiar
            </button>
          )}
        </form>
      </div>

{items.length > 0 && (
  <MediaGrid
    items={items}
    renderActions={currentUser ? (item) => <AddToListButton item={item} /> : undefined}
  />
)}
      {isLoading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {isEmpty && <EmptyState message={MESSAGES.NO_RESULTS} />}

      {canLoadMore && (
        <button className="button explore__more" type="button" onClick={handleLoadMore}>
          Cargar más
        </button>
      )}
    </section>
  );
}

export default Explore;