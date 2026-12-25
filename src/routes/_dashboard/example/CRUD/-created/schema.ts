import { z } from 'zod';
import type { Translate } from '@/provider/locale-provider';

export const createExampleSchema = (t: Translate) =>
  z.object({ name: z.string().trim().min(1, t('example.validation.name_required')) });

export type CreateExampleValues = z.infer<ReturnType<typeof createExampleSchema>>;
