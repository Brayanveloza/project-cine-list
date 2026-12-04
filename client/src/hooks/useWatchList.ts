import { useEffect, useState } from 'react';
import { MESSAGES } from '../config/constants';
import type { NoticeContextValue } from '../contexts/NoticeContext';
import type { WatchListContextValue, WatchListStatus } from '../contexts/WatchListContext';
import type { EntryStatus, ListEntry } from '../types/entry';
import type { MediaItem } from '../types/tmdb';
import { getEntryId, toListEntry } from '../utils/entries';
import { createEntry, deleteEntry, getEntries, updateEntry } from '../utils/mainApi';

interface ListState {
  ownerId: string;
  entries: ListEntry[];
}

const getMessage = (error: unknown) =>
  error instanceof Error ? error.message : MESSAGES.SERVER_ERROR;

export function useWatchList(
  userId: string | null,
  showNotice: NoticeContextValue['showNotice'],
): WatchListContextValue {
  const [listState, setListState] = useState<ListState | null>(null);
  const [failedFor, setFailedFor] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    if (userId) {
      getEntries()
        .then((apiEntries) => {
          if (!isCancelled) {
            setListState({ ownerId: userId, entries: apiEntries.map(toListEntry) });
          }
        })
        .catch((error: unknown) => {
          if (!isCancelled) {
            setFailedFor(userId);
            showNotice('error', getMessage(error));
          }
        });
    }

    return () => {
      isCancelled = true;
    };
  }, [userId, showNotice]);

  const ownedState = listState !== null && listState.ownerId === userId ? listState : null;
  const entries = ownedState ? ownedState.entries : [];

  let loadStatus: WatchListStatus = 'loading';
  if (userId === null) {
    loadStatus = 'idle';
  } else if (ownedState) {
    loadStatus = 'ready';
  } else if (failedFor === userId) {
    loadStatus = 'error';
  }

  const updateEntries = (updater: (current: ListEntry[]) => ListEntry[]) => {
    if (userId === null) return;
    const ownerId = userId;
    setListState((previous) => ({
      ownerId,
      entries: updater(previous !== null && previous.ownerId === ownerId ? previous.entries : []),
    }));
  };

  const getEntry = (entryId: string) => entries.find((entry) => entry.entryId === entryId);

  const fail = (error: unknown) => {
    showNotice('error', getMessage(error));
    return false;
  };

  const setStatus = async (item: MediaItem, status: EntryStatus) => {
    const existing = getEntry(getEntryId(item));
    try {
      const saved = existing
        ? await updateEntry(existing._id, { status })
        : await createEntry({
            tmdbId: item.id,
            mediaType: item.mediaType,
            category: item.category,
            title: item.title,
            posterUrl: item.posterUrl,
            overview: item.overview,
            year: item.year,
            rating: item.rating,
            status,
          });
      const entry = toListEntry(saved);
      updateEntries((current) =>
        existing
          ? current.map((old) => (old.entryId === entry.entryId ? entry : old))
          : [entry, ...current],
      );
      showNotice('success', existing ? MESSAGES.STATUS_UPDATED : MESSAGES.ENTRY_ADDED);
      return true;
    } catch (error) {
      return fail(error);
    }
  };

  const updateNotes = async (entryId: string, notes: string) => {
    const existing = getEntry(entryId);
    if (!existing) return false;
    try {
      const entry = toListEntry(await updateEntry(existing._id, { notes }));
      updateEntries((current) =>
        current.map((old) => (old.entryId === entry.entryId ? entry : old)),
      );
      return true;
    } catch (error) {
      return fail(error);
    }
  };

  const removeEntry = async (entryId: string) => {
    const existing = getEntry(entryId);
    if (!existing) return false;
    try {
      await deleteEntry(existing._id);
      updateEntries((current) => current.filter((old) => old.entryId !== entryId));
      showNotice('success', MESSAGES.ENTRY_REMOVED);
      return true;
    } catch (error) {
      return fail(error);
    }
  };

  return { entries, loadStatus, getEntry, setStatus, updateNotes, removeEntry };
}