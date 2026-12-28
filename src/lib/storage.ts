export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/** Read the current key, or migrate a saved value from the previous brand key. */
export function readStorageMigrating<T>(key: string, legacyKey: string, fallback: T): T {
  try {
    const current = localStorage.getItem(key);
    if (current !== null) return JSON.parse(current) as T;

    const legacy = localStorage.getItem(legacyKey);
    if (legacy !== null) {
      localStorage.setItem(key, legacy);
      return JSON.parse(legacy) as T;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save ${key} in local storage.`, error);
  }
}