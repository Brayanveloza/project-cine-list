import {
  ANIMATION_GENRE_ID,
  TMDB_API_KEY,
  TMDB_BASE_URL,
  TMDB_IMAGE_URL,
  TMDB_LANGUAGE,
} from '../config/constants';
import type {
  Category,
  MediaItem,
  MediaPage,
  TmdbListResponse,
  TmdbResult,
} from '../types/tmdb';

const mediaTypeOf = (category: Category): 'movie' | 'tv' =>
  category === 'movie' ? 'movie' : 'tv';

const getCategory = (result: TmdbResult, mediaType: 'movie' | 'tv'): Category => {
  if (mediaType === 'movie') return 'movie';
  return result.genre_ids.includes(ANIMATION_GENRE_ID) ? 'animation' : 'series';
};

const normalize = (result: TmdbResult, mediaType: 'movie' | 'tv'): MediaItem => ({
  id: result.id,
  title: result.title ?? result.name ?? 'Sin título',
  posterUrl: result.poster_path ? `${TMDB_IMAGE_URL}${result.poster_path}` : null,
  overview: result.overview,
  year: (result.release_date ?? result.first_air_date ?? '').slice(0, 4),
  rating: result.vote_average,
  mediaType,
  category: getCategory(result, mediaType),
});

export async function fetchMedia(
  category: Category,
  page = 1,
  query = '',
): Promise<MediaPage> {
  const mediaType = mediaTypeOf(category);
  const isSearch = query.trim() !== '';
  const endpoint = isSearch ? `search/${mediaType}` : `discover/${mediaType}`;

  const params = new URLSearchParams({
    api_key: TMDB_API_KEY,
    language: TMDB_LANGUAGE,
    page: String(page),
  });
  if (isSearch) params.set('query', query.trim());
  if (!isSearch && category === 'animation') {
    params.set('with_genres', String(ANIMATION_GENRE_ID));
  }
  if (!isSearch && category === 'series') {
    params.set('without_genres', String(ANIMATION_GENRE_ID));
  }

  const response = await fetch(`${TMDB_BASE_URL}/${endpoint}?${params}`);
  if (!response.ok) {
    throw new Error(`Error ${response.status} al consultar TMDB`);
  }

  const data: TmdbListResponse = await response.json();
  const results =
    isSearch && category !== 'movie'
      ? data.results.filter((result) => getCategory(result, mediaType) === category)
      : data.results;

  return {
    items: results.map((result) => normalize(result, mediaType)),
    page: data.page,
    totalPages: data.total_pages,
  };
}