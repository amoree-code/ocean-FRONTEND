import { z } from 'zod';

// Messages are translation keys (namespace:key), resolved by the form.
export const loginSchema = z.object({
  email: z.email('auth:emailInvalid'),
  password: z.string().min(1, 'auth:passwordRequired'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const loginSearchSchema = z.object({
  redirect: z.string().optional().catch(undefined),
});
