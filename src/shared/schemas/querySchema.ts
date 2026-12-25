import { z } from 'zod';

/** Paging, the same on every list. Features extend it with their own filters. */
export const baseQuery = z.object({
  page: z.coerce.number().int().min(1).default(1).catch(1),
  perPage: z.coerce.number().int().min(1).max(100).default(10).catch(10),
});

/** The entry a dropdown shows for "no filter"; it never reaches the API. */
export const ALL = 'ALL';
