import { useRouter } from '@tanstack/react-router';
import { useLocale } from '@/app/providers/locale-provider';
import { Button } from '@/shared/components/ui/button';
import { getErrorMessage } from '@/shared/lib/http/error';

export function ErrorView({ error }: { error: unknown }) {
  const { t } = useLocale();
  const router = useRouter();
  return (
    <div
      role="alert"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-6 text-center"
    >
      <h1 className="text-2xl font-semibold">{t('errorView.title')}</h1>
      <p className="text-muted-foreground">{getErrorMessage(error)}</p>
      <Button onClick={() => router.invalidate()}>{t('errorView.retry')}</Button>
    </div>
  );
}
