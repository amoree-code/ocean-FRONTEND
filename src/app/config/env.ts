import { z } from 'zod';
import app from './app.json';

const envSchema = z.object({
  VITE_API_URL: z.string().min(1).default(app.api.baseUrl),
});

export const env = envSchema.parse(import.meta.env);
