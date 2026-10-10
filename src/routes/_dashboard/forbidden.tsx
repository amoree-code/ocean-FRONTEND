import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '@/shared/components/ui/button';
import { useT } from '@/shared/i18n/use-t';

export const Route = createFileRoute('/_dashboard/forbidden')({
  component: Forbidden,
});

function Forbidden() {
  const t = useT(['auth', 'navigation']);
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <h1 className="text-2xl font-semibold">{t('auth:forbiddenTitle')}</h1>
      <p className="text-muted-foreground">{t('auth:forbiddenText')}</p>
      <Button asChild>
        <Link to="/">{t('navigation:goHome')}</Link>
      </Button>
    </div>
  );
}
