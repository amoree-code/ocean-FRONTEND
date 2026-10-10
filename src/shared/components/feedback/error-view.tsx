import { useRouter } from '@tanstack/react-router';
import { Button } from '@/shared/components/ui/button';
import { useT } from '@/shared/i18n/use-t';
import { errorMessageKey } from '@/shared/lib/http/normalize-error';

export function ErrorView({ error }: { error: unknown }) {
  const t = useT(['navigation', 'errors']);
  const router = useRouter();
  return (
    <div
      role="alert"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-6 text-center"
    >
      <h1 className="text-2xl font-semibold">{t('navigation:errorTitle')}</h1>
      <p className="text-muted-foreground">{t(errorMessageKey(error))}</p>
      <Button onClick={() => router.invalidate()}>{t('navigation:retry')}</Button>
    </div>
  );
}
