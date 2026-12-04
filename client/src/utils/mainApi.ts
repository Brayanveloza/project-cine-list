import { API_URL, MESSAGES, TOKEN_STORAGE_KEY } from '../config/constants';
import type { Profile } from '../types/profile';
import type { User } from '../types/user';
import type { ApiEntry, EntryStatus, NewEntryData } from '../types/entry';

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const getToken = (): string | null => {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
};

export const saveToken = (token: string) => {
  try {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } catch (error) {
    console.error('No se pudo guardar la sesión', error);
  }
};

export const removeToken = () => {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch (error) {
    console.error('No se pudo borrar la sesión', error);
  }
};

interface RequestOptions {
  method?: string;
  body?: unknown;
}

async function request<T>(path: string, { method = 'GET', body }: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, MESSAGES.NETWORK_ERROR);
  }

  const data: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      typeof data === 'object' && data !== null && 'message' in data && typeof data.message === 'string'
        ? data.message
        : MESSAGES.SERVER_ERROR;
    throw new ApiError(response.status, message);
  }

  return data as T;
}

interface Credentials {
  email: string;
  password: string;
}

export const signUp = (data: Credentials & { name: string }) =>
  request<User>('/signup', { method: 'POST', body: data });

export const signIn = (data: Credentials) =>
  request<{ token: string }>('/signin', { method: 'POST', body: data });

export const getCurrentUser = () => request<User>('/users/me');

export const updateCurrentUser = (changes: Partial<Profile>) =>
  request<User>('/users/me', { method: 'PATCH', body: changes });

export const getEntries = () => request<ApiEntry[]>('/entries');

export const createEntry = (data: NewEntryData) =>
  request<ApiEntry>('/entries', { method: 'POST', body: data });

export const updateEntry = (id: string, changes: { status?: EntryStatus; notes?: string }) =>
  request<ApiEntry>(`/entries/${id}`, { method: 'PATCH', body: changes });

export const deleteEntry = (id: string) =>
  request<ApiEntry>(`/entries/${id}`, { method: 'DELETE' });