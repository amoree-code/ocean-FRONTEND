import { useLocale, useT } from '@/app/providers/locale-provider';
import { Button } from '@/shared/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';
import type { PaginationState } from './data-table.types';

const PAGE_SIZES = [10, 25, 50, 100];

export function DataTablePagination({ pagination }: { pagination: PaginationState }) {
  const t = useT();
  const { locale } = useLocale();
  const { page, pageSize, total, onPageChange, onPageSizeChange } = pagination;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 text-sm">
      <span className="text-muted-foreground">
        {t('common.total', { amount: total.toLocaleString(locale) })}
      </span>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground hidden sm:inline">{t('common.rowsPerPage')}</span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => onPageSizeChange(Number(value))}
          >
            <SelectTrigger className="w-20" aria-label={t('common.rowsPerPage')}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZES.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size.toLocaleString(locale)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <span>
          {t('common.pageOf', {
            page: page.toLocaleString(locale),
            pages: pageCount.toLocaleString(locale),
          })}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          {t('common.previous')}
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          {t('common.next')}
        </Button>
      </div>
    </div>
  );
}
