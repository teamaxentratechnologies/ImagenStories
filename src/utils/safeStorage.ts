/**
 * Safe versioned localStorage helpers strictly scoped to Imagen Stories demo keys.
 * Never calls localStorage.clear() and returns explicit error codes on unavailable,
 * corrupted, or quota-exceeded storage operations.
 */

export type StorageErrorCode = 'UNAVAILABLE' | 'CORRUPTED' | 'QUOTA';

export type StorageReadResult<T> =
  { ok: true; value: T | null } | { ok: false; error: string; code: StorageErrorCode };

export type StorageWriteResult =
  { ok: true } | { ok: false; error: string; code: StorageErrorCode };

function getAvailableStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readStorageJson<T>(key: string): StorageReadResult<T> {
  const storage = getAvailableStorage();
  if (!storage) {
    return {
      ok: false,
      code: 'UNAVAILABLE',
      error: 'Browser localStorage is unavailable. Running in memory-only demo mode.',
    };
  }
  try {
    const raw = storage.getItem(key);
    if (raw === null) return { ok: true, value: null };
    const parsed = JSON.parse(raw) as T;
    return { ok: true, value: parsed };
  } catch {
    return {
      ok: false,
      code: 'CORRUPTED',
      error: 'Stored demo data appears corrupted or malformed JSON.',
    };
  }
}

export function writeStorageJson<T>(key: string, value: T): StorageWriteResult {
  const storage = getAvailableStorage();
  if (!storage) {
    return {
      ok: false,
      code: 'UNAVAILABLE',
      error:
        'Browser localStorage is unavailable. Changes exist in memory only and will not survive reload.',
    };
  }
  try {
    storage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    const isQuota =
      err instanceof Error &&
      (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED');
    return {
      ok: false,
      code: 'QUOTA',
      error: isQuota
        ? 'Browser storage quota exceeded. Changes exist in memory only and were not persisted.'
        : 'Could not write to browser localStorage. Changes exist in memory only and were not persisted.',
    };
  }
}

export function removeStorageKey(key: string): StorageWriteResult {
  const storage = getAvailableStorage();
  if (!storage) {
    return {
      ok: false,
      code: 'UNAVAILABLE',
      error: 'Browser localStorage is unavailable. Could not remove stored key.',
    };
  }
  try {
    storage.removeItem(key);
    return { ok: true };
  } catch {
    return {
      ok: false,
      code: 'QUOTA',
      error: 'Failed to remove Imagen Stories demo storage key.',
    };
  }
}
