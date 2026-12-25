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

export function DataTablePagination({ pagination }: { pagination: PaginationState }) {
  const { locale, t } = useLocale();
  const { page, pageSize, total, onPageChange, onPageSizeChange } = pagination;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-sm">
      <span className="text-muted-foreground">
        {t('datatable.total', { total: total.toLocaleString(locale) })}
      </span>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground hidden sm:inline">
            {t('datatable.rows_per_page')}
          </span>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => onPageSizeChange(Number(value))}
          >
            <SelectTrigger className="w-20" aria-label={t('datatable.rows_per_page')}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              {PAGE_SIZES.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size.toLocaleString(locale)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <span>
          {t('datatable.page_of', {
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
          {t('datatable.previous')}
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          {t('datatable.next')}
        </Button>
      </div>
    </div>
  );
}
