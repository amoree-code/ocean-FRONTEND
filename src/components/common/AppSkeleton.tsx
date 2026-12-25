import type { ReactNode } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useLocale } from '@/provider/locale-provider';

/*
 * Loading placeholders. Each one is drawn with the same components and spacing as what replaces it
 * (the header, the filters, the table), so nothing jumps when the data arrives.
 * A page shows the one that matches its own layout; `RoutePending` is the router's default.
 */

/** Cell widths, cycled per column: a row of equal bars reads as a placeholder, not as data. */
const CELL_WIDTHS = ['w-32', 'w-40', 'w-20', 'w-24', 'w-16', 'w-28', 'w-20', 'w-24'];

/** Never more rows than a screen holds, whatever the page size. */
const MAX_ROWS = 10;

/** Placeholder slots: they never move, so their position is a stable key. */
const slots = (count: number) => Array.from({ length: count }, (_, index) => `slot-${index}`);

/** Announces the wait once to a screen reader; the bars themselves are hidden from it. */
function Loading({ className, children }: { className?: string; children: ReactNode }) {
  const { t } = useLocale();
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{t('common.loading')}</span>
      <div aria-hidden="true" className="contents">
        {children}
      </div>
    </div>
  );
}

/** The title row of a page (`PageHeader`): title, description and, when the page has one, its action. */
export function PageHeaderSkeleton({ actions = 1 }: { actions?: number }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      {actions > 0 ? (
        <div className="flex items-center gap-2">
          {slots(actions).map((slot) => (
            <Skeleton key={slot} className="h-9 w-32" />
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** The filter bar (`FilterBar`): the search box and the "Filters" button. */
export function FilterBarSkeleton() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Skeleton className="h-9 w-full sm:max-w-sm sm:flex-1" />
      <Skeleton className="h-9 w-28" />
    </div>
  );
}

interface TableSkeletonProps {
  /**
   * The list's own columns: their labels are shown as they are, so only the rows wait. A column
   * without a text label (the row actions) gets the menu button's square. A number draws bars instead.
   */
  columns: number | readonly { header?: unknown }[];
  /** The page size; capped at a screenful. */
  rows?: number;
  /** False for a list that is not paged: its footer is a line of totals, not the pager. */
  paged?: boolean;
}

/** A `DataTable` waiting for its rows: the same frame, header and pagination footer. */
export function TableSkeleton(props: TableSkeletonProps) {
  return (
    <Loading>
      <TableFrame {...props} />
    </Loading>
  );
}

function TableFrame({ columns, rows = MAX_ROWS, paged = true }: TableSkeletonProps) {
  const labels =
    typeof columns === 'number'
      ? Array.from({ length: columns }, () => undefined)
      : columns.map(({ header }) => (typeof header === 'string' ? header : ''));
  const heads = labels.map((label, column) => ({
    key: `column-${column}`,
    label,
    width: CELL_WIDTHS[column % CELL_WIDTHS.length],
  }));

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            {heads.map(({ key, label, width }) => (
              <TableHead key={key} className="text-muted-foreground">
                {label === undefined ? <Skeleton className={`h-3.5 ${width}`} /> : label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {slots(Math.min(Math.max(rows, 1), MAX_ROWS)).map((row) => (
            <TableRow key={row}>
              {heads.map(({ key, label, width }) => (
                <TableCell key={key}>
                  {label === '' ? (
                    <div className="flex justify-end">
                      <Skeleton className="size-8" />
                    </div>
                  ) : (
                    <Skeleton className={`h-4 ${width}`} />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
        <Skeleton className="h-4 w-20" />
        {paged ? (
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-16" />
          </div>
        ) : (
          <Skeleton className="h-4 w-20" />
        )}
      </div>
    </div>
  );
}

/**
 * The router's default while a route is pending: a list page (header, filter bar, table). It sits
 * inside the shell's `page-container`, so it takes the page's gap and adds no padding of its own.
 */
export function RoutePending() {
  return (
    <Loading className="flex flex-1 flex-col gap-(--page-gap)">
      <PageHeaderSkeleton />
      <FilterBarSkeleton />
      <TableFrame columns={5} />
    </Loading>
  );
}
