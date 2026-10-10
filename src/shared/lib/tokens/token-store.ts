import { createLocalStorageTokens } from './token-storage';

/** Contract: any implementation (memory, localStorage, cookie bridge) is interchangeable. */
export interface TokenStore {
  get(): string | null;
  set(token: string): void;
  clear(): void;
}

// Swap this one line to change where the access token lives.
export const tokenStore: TokenStore = createLocalStorageTokens();
