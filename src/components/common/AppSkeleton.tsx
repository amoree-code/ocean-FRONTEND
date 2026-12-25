import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useLocale } from '@/provider/locale-provider';

/** Never more rows than a screen holds, whatever the page size. */
const MAX_ROWS = 10;

/** A list waiting for its rows: the same card and row height as the table that replaces it. */
export function TableSkeleton({ rows = MAX_ROWS }: { rows?: number }) {
  const { t } = useLocale();
  // They never move, so their position is a stable key.
  const lines = Array.from({ length: Math.min(rows, MAX_ROWS) }, (_, index) => `row-${index}`);
  return (
    <Card role="status" className="gap-0 divide-y py-0">
      <span className="sr-only">{t('common.loading')}</span>
      <div className="bg-muted/50 h-10" />
      {lines.map((line) => (
        <div key={line} className="flex h-12 items-center gap-4 px-4">
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-24" />
        </div>
      ))}
      <div className="h-14" />
    </Card>
  );
}

/** The router's default while a page loads: a title, then a list. */
export function PageSkeleton() {
  return (
    <>
      <Skeleton className="h-8 w-48" />
      <TableSkeleton />
    </>
  );
}
