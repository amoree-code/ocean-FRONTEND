import { createLocalStorageTokens, createMemoryTokens } from './token-storage';

describe.each([
  ['memory', createMemoryTokens],
  ['localStorage', createLocalStorageTokens],
])('%s token store', (_name, create) => {
  it('stores, reads and clears a token', () => {
    const store = create();
    expect(store.get()).toBeNull();
    store.set('abc');
    expect(store.get()).toBe('abc');
    store.clear();
    expect(store.get()).toBeNull();
  });
});
