import { z } from 'zod';

// VITE_API_URL is required and must be a full URL: set it in .env (see .env.example).
const envSchema = z.object({
  VITE_API_URL: z.string().url(),
  VITE_APP_NAME: z.string().min(1).default('Dashboard Template'),
});

export const env = envSchema.parse(import.meta.env);
