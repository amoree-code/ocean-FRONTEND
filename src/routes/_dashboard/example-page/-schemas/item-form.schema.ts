import { z } from 'zod';

// Messages are translation keys (namespace:key), resolved by the form.
export const itemFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'items:validation.nameRequired')
    .max(80, 'items:validation.nameTooLong'),
  description: z.string().trim().max(500),
  status: z.enum(['active', 'inactive']),
});

export type ItemFormValues = z.infer<typeof itemFormSchema>;
