import { z } from 'zod';

/** Paging in the URL, the same on every list. Features extend it with their own filters. */
export const baseQuery = z.object({
  page: z.coerce.number().int().min(1).default(1).catch(1),
  perPage: z.coerce.number().int().min(1).max(100).default(10).catch(10),
});

/** The envelope every list endpoint answers. Field names are the backend's. */
export interface Paginated<TItem> {
  items: TItem[];
  page: number;
  perPage: number;
  totalPages: number;
  totalItems: number;
}
