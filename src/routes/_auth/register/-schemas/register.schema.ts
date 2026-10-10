import { z } from 'zod';

// Messages are translation keys (namespace:key), resolved by the form.
export const registerSchema = z
  .object({
    name: z.string().trim().min(1, 'auth:nameRequired'),
    email: z.email('auth:emailInvalid'),
    password: z.string().min(8, 'auth:passwordMin'),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: 'auth:passwordMismatch',
  });

export type RegisterInput = z.infer<typeof registerSchema>;
