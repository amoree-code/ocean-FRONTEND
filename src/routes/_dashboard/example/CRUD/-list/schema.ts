import { z } from 'zod';
import { baseQuery } from '@/shared/schemas/querySchema';
import { EXAMPLE_STATUSES } from './type';

/** Filters and paging live in the URL: this is the shape of `?page=2&name=item&status=ACTIVE`. */
export const exampleFilter = baseQuery.extend({
  name: z.string().min(1).optional().catch(undefined),
  status: z.enum(EXAMPLE_STATUSES).optional().catch(undefined),
});

export type ExampleFilter = z.infer<typeof exampleFilter>;
