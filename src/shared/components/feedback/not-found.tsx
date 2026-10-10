import { Link } from '@tanstack/react-router';
import { Button } from '@/shared/components/ui/button';
import { useT } from '@/shared/i18n/use-t';

export function NotFound() {
  const t = useT('navigation');
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="text-2xl font-semibold">{t('notFoundTitle')}</h1>
      <p className="text-muted-foreground">{t('notFoundText')}</p>
      <Button asChild>
        <Link to="/">{t('goHome')}</Link>
      </Button>
    </div>
  );
}
