export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 72;
export const BCRYPT_ROUNDS = 10;
export const TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60;
export const JSON_BODY_LIMIT = '10kb';
export const MONGO_DUPLICATE_KEY_CODE = 11000;

export const AUTH_RATE_LIMIT = {
  WINDOW_MS: 15 * 60 * 1000,
  MAX_REQUESTS: 10,
} as const;

export const USER_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 40,
  ABOUT_MIN: 2,
  ABOUT_MAX: 60,
  BIO_MAX: 500,
} as const;

export const DEFAULT_USER = {
  about: 'Amante del cine y las series',
  bio: 'Todavía no has escrito nada sobre ti. Usa el botón de editar para contar qué te gusta ver.',
} as const;

export const ENTRY_STATUSES = ['liked', 'pending', 'disliked'] as const;
export const MEDIA_TYPES = ['movie', 'tv'] as const;
export const ENTRY_CATEGORIES = ['movie', 'series', 'animation'] as const;
export const AVATAR_BASE_URL = 'https://api.dicebear.com/11.x/thumbs/svg';

export const ENTRY_LIMITS = {
  TITLE_MAX: 200,
  OVERVIEW_MAX: 2000,
  YEAR_MAX: 10,
  POSTER_MAX: 300,
  NOTES_MAX: 600,
  RATING_MIN: 0,
  RATING_MAX: 10,
} as const;

export const MESSAGES = {
  MISSING_FIELDS: 'Faltan campos obligatorios.',
  PASSWORD_LENGTH: `La contraseña debe tener entre ${PASSWORD_MIN_LENGTH} y ${PASSWORD_MAX_LENGTH} caracteres.`,
  INVALID_EMAIL: 'El correo no es válido.',
  INVALID_AVATAR: 'El enlace de la foto no es válido.',
  NAME_LENGTH: `El nombre debe tener entre ${USER_LIMITS.NAME_MIN} y ${USER_LIMITS.NAME_MAX} caracteres.`,
  ABOUT_LENGTH: `La descripción debe tener entre ${USER_LIMITS.ABOUT_MIN} y ${USER_LIMITS.ABOUT_MAX} caracteres.`,
  BIO_LENGTH: `El texto no puede superar los ${USER_LIMITS.BIO_MAX} caracteres.`,
  INVALID_DATA: 'Los datos enviados no son válidos.',
  INVALID_JSON: 'El cuerpo de la petición no es un JSON válido.',
  INVALID_CREDENTIALS: 'Correo o contraseña incorrectos.',
  EMAIL_TAKEN: 'Ya existe una cuenta con ese correo.',
  DUPLICATE_ENTRY: 'Este título ya está en tu lista.',
  UNAUTHORIZED: 'Necesitas iniciar sesión para hacer esto.',
  FORBIDDEN: 'No tienes permiso para realizar esta acción.',
  USER_NOT_FOUND: 'Usuario no encontrado.',
  ROUTE_NOT_FOUND: 'La ruta solicitada no existe.',
  TOO_MANY_REQUESTS: 'Demasiados intentos. Inténtalo de nuevo más tarde.',
  SERVER_ERROR: 'Ocurrió un error en el servidor.',
  ENTRY_NOT_FOUND: 'No encontramos este título en tu lista.',
  INVALID_STATUS: 'El estado no es válido.',
  INVALID_MEDIA_TYPE: 'El tipo de contenido no es válido.',
  TITLE_LENGTH: `El título no puede superar los ${ENTRY_LIMITS.TITLE_MAX} caracteres.`,
  NOTES_LENGTH: `Las notas no pueden superar los ${ENTRY_LIMITS.NOTES_MAX} caracteres.`,
  INVALID_CATEGORY: 'La categoría no es válida.',
  NAME_REQUIRED: 'El nombre es obligatorio.',
};

