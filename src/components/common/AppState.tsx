import { Link, useRouter } from '@tanstack/react-router';
import { FileQuestion, Inbox, type LucideIcon, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { useLocale } from '@/provider/locale-provider';

interface StateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  /** The way out: a button or a link. */
  children?: ReactNode;
}

/** What a page shows instead of its content: an icon, a title, a line of help and a way out. */
function State({ icon: Icon, title, description, children }: StateProps) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        {description ? <EmptyDescription>{description}</EmptyDescription> : null}
      </EmptyHeader>
      {children ? <EmptyContent>{children}</EmptyContent> : null}
    </Empty>
  );
}

/** Nothing to list. It has no card of its own: it sits inside the table's. */
export function EmptyState({ title }: { title: string }) {
  return <State icon={Inbox} title={title} />;
}

/** The content could not load. The reason is in the toast; this is where to try again. */
export function ErrorState({ onRetry }: { onRetry: () => void }) {
  const { t } = useLocale();
  return (
    <Card role="alert">
      <State
        icon={TriangleAlert}
        title={t('errors.page_failed')}
        description={t('errors.page_failed_help')}
      >
        <Button onClick={onRetry}>{t('errors.try_again')}</Button>
      </State>
    </Card>
  );
}

/** The router's default when a page throws. */
export function PageError() {
  const router = useRouter();
  return <ErrorState onRetry={() => router.invalidate()} />;
}

/** The router's default for an address that does not exist. */
export function PageNotFound() {
  const { t } = useLocale();
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <State
          icon={FileQuestion}
          title={t('not_found.title')}
          description={t('not_found.description')}
        >
          <Button asChild>
            <Link to="/">{t('not_found.go_home')}</Link>
          </Button>
        </State>
      </Card>
    </div>
  );
}
