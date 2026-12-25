import { z } from 'zod';

// Every VITE_ variable the app reads, with its default. Set them in .env (see .env.example).
const envSchema = z.object({
  VITE_API_URL: z.string().url(),
  VITE_APP_NAME: z.string().min(1).default('Dashboard Template'),
});

const result = envSchema.safeParse(import.meta.env);

// This runs before React mounts, so a missing variable would otherwise be a blank page with no clue.
if (!result.success) {
  const lines = result.error.issues.map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`);
  throw new Error(
    `Invalid environment variables:\n${lines.join('\n')}\nSet them in .env, then restart the dev server.`,
  );
}

export const env = result.data;
