import type { ExampleItem } from './CRUD/-list/type';

/**
 * Stands in for a backend so the example works without one; a reload resets it. A real feature has
 * no such file: its services call `axios` from `@/lib/axios`.
 */
export const exampleStore: { items: ExampleItem[] } = {
  items: Array.from({ length: 24 }, (_, index) => ({
    id: String(index + 1),
    name: `Item ${index + 1}`,
    status: index % 3 === 2 ? 'ARCHIVED' : 'ACTIVE',
    createdAt: new Date(Date.UTC(2026, 0, index + 1)).toISOString(),
  })),
};
