export type Category = 'movie' | 'series' | 'animation';

export interface TmdbResult {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  overview: string;
  release_date?: string;
  first_air_date?: string;
  vote_average: number;
  genre_ids: number[];
}

export interface TmdbListResponse {
  page: number;
  results: TmdbResult[];
  total_pages: number;
  total_results: number;
}

export interface MediaItem {
  id: number;
  title: string;
  posterUrl: string | null;
  overview: string;
  year: string;
  rating: number;
  mediaType: 'movie' | 'tv';
  category: Category;
}

export interface MediaPage {
  items: MediaItem[];
  page: number;
  totalPages: number;
}