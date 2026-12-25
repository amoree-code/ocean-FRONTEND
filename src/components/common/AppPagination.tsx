import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocale } from '@/provider/locale-provider';
import type { PaginationState } from './tableTypes';

const PAGE_SIZES = [10, 25, 50, 100];

/** The table's footer: the total, the page size, and one step back or forward. */
export function AppPagination({ pagination }: { pagination: PaginationState }) {
  const { locale, t } = useLocale();
  const { page, pageSize, total, onPageChange, onPageSizeChange } = pagination;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const format = (value: number) => value.toLocaleString(locale);

  return (
    <div className="flex items-center gap-2 border-t px-4 py-3 text-sm">
      <span className="text-muted-foreground me-auto">
        {t('datatable.total', { total: format(total) })}
      </span>
      <Select value={String(pageSize)} onValueChange={(value) => onPageSizeChange(Number(value))}>
        <SelectTrigger size="sm" aria-label={t('datatable.rows_per_page')}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {PAGE_SIZES.map((size) => (
            <SelectItem key={size} value={String(size)}>
              {format(size)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={t('datatable.previous')}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft className="rtl:rotate-180" />
      </Button>
      <span className="tabular-nums">
        {t('datatable.page_of', { page: format(page), pages: format(pageCount) })}
      </span>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={t('datatable.next')}
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight className="rtl:rotate-180" />
      </Button>
    </div>
  );
}
