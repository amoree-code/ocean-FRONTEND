import { z } from 'zod';

// Defaults make the project run right after clone with no .env file:
// the mock backend (MSW) is on in dev, off in production builds.
const envSchema = z.object({
  VITE_API_URL: z.string().min(1).default('/api'),
  VITE_API_MOCK: z
    .enum(['true', 'false'])
    .default(import.meta.env.DEV ? 'true' : 'false')
    .transform((value) => value === 'true'),
});

export const env = envSchema.parse(import.meta.env);
