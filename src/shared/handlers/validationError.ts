import { zodResolver } from '@hookform/resolvers/zod';
import { type DefaultValues, type FieldValues, useForm } from 'react-hook-form';
import type { z } from 'zod';
import { type Translate, useLocale } from '@/provider/locale-provider';

/**
 * A form that is checked before anything is sent. What the schema refuses shows as text under its
 * field (`FieldError`) and never reaches the backend, so it is never a toast.
 */
export function useValidatedForm<TValues extends FieldValues>(
  schema: (t: Translate) => z.ZodType<TValues, TValues>,
  defaultValues: DefaultValues<TValues>,
) {
  const { t } = useLocale();
  return useForm<TValues>({ resolver: zodResolver(schema(t)), defaultValues });
}
