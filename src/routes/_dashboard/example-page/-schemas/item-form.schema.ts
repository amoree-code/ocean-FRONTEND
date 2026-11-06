import { z } from 'zod';

export const itemFormSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(80, 'Name is too long'),
  description: z.string().trim().max(500),
  status: z.enum(['active', 'inactive']),
});

export type ItemFormValues = z.infer<typeof itemFormSchema>;
