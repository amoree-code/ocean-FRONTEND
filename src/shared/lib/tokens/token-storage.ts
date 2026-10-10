import type { TokenStore } from './token-store';

const KEY = 'access-token';

export function createMemoryTokens(): TokenStore {
  let token: string | null = null;
  return {
    get: () => token,
    set: (value) => {
      token = value;
    },
    clear: () => {
      token = null;
    },
  };
}

/** Temporary default until the backend supports an HttpOnly refresh cookie only. */
export function createLocalStorageTokens(): TokenStore {
  const fallback = createMemoryTokens();
  return {
    get() {
      try {
        return localStorage.getItem(KEY);
      } catch {
        return fallback.get();
      }
    },
    set(value) {
      try {
        localStorage.setItem(KEY, value);
      } catch {
        fallback.set(value);
      }
    },
    clear() {
      try {
        localStorage.removeItem(KEY);
      } catch {
        fallback.clear();
      }
    },
  };
}
