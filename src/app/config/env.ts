import { z } from 'zod';

// Defaults make the project run right after clone with no .env file.
const envSchema = z.object({
  VITE_API_URL: z.string().min(1).default('/api'),
  /** Shown in the sidebar, the header and the browser title. Also set the title in index.html. */
  VITE_APP_NAME: z.string().min(1).default('Dashboard Template'),
});

export const env = envSchema.parse(import.meta.env);
