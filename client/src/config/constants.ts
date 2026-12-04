import type { CategoryFilter, EntryStatus, ListFilter } from '../types/entry';
export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p/w342';
export const TMDB_LANGUAGE = 'es-MX';
export const ANIMATION_GENRE_ID = 16;

import type { Category } from '../types/tmdb';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'movie', label: 'Películas' },
  { id: 'series', label: 'Series' },
  { id: 'animation', label: 'Series animadas' },
];

export const CATEGORY_FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Todas las categorías' },
  ...CATEGORIES,
];

export const API_URL = import.meta.env.VITE_API_URL;
export const TOKEN_STORAGE_KEY = 'cine-list-token';
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;
export const NOTICE_DURATION_MS = 4000;

export const MESSAGES = {
  LOAD_ERROR: 'No se pudieron cargar los títulos. Revisa tu conexión e inténtalo de nuevo.',
  NO_RESULTS: 'No encontramos resultados para tu búsqueda.',
  LOADING: 'Cargando...',
  EMPTY_LIST: 'Aún no tienes títulos en tu lista. Ve a Explorar y agrégalos.',
  EMPTY_FILTER: 'No hay títulos con estos filtros.',
  ENTRY_NOT_FOUND: 'No encontramos este título en tu lista.',
  NOTES_SAVED: 'Notas guardadas.',
  NETWORK_ERROR: 'No se pudo conectar con el servidor. Inténtalo de nuevo.',
  SERVER_ERROR: 'Ocurrió un error inesperado.',
  SIGNED_IN: 'Sesión iniciada.',
  SIGNED_OUT: 'Sesión cerrada.',
  ACCOUNT_CREATED: '¡Cuenta creada! Bienvenido.',
  PROFILE_UPDATED: 'Perfil actualizado.',
  SAVING: 'Guardando...',
  ENTRY_ADDED: 'Título agregado a tu lista.',
  STATUS_UPDATED: 'Estado actualizado.',
  ENTRY_REMOVED: 'Título quitado de tu lista.',
  LIST_LOAD_ERROR: 'No se pudo cargar tu lista.',
};

export const NOTES_MAX_LENGTH = 600;

export const ENTRY_STATUSES: { id: EntryStatus; label: string }[] = [
  { id: 'liked', label: 'Me gustó' },
  { id: 'pending', label: 'Pendiente' },
  { id: 'disliked', label: 'No me gustó' },
];

export const LIST_FILTERS: { id: ListFilter; label: string }[] = [
  { id: 'all', label: 'Todas' },
  ...ENTRY_STATUSES,
];

export const AUTHOR = {
  name: 'Brayan Steven Veloza',
  role: 'Desarrollador web',
  bio: 'Soy estudiante de desarrollo web en TripleTen y me gusta crear aplicaciones con React y TypeScript. Disfruto ver películas, series y anime, y por eso creé Cine List para llevar el registro de todo lo que veo.',
};