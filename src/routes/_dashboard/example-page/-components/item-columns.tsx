import { Link } from '@tanstack/react-router';
import { MoreHorizontal } from 'lucide-react';
import { roles } from '@/app/config/roles';
import { RoleGate } from '@/shared/components/access/role-gate';
import { createColumns, type DataTableColumn } from '@/shared/components/data-table/table-features';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { useFormat } from '@/shared/i18n/format';
import { useT } from '@/shared/i18n/use-t';
import type { Item } from '../-types/item.types';

interface ItemColumnsOptions {
  onEdit: (item: Item) => void;
  onDelete: (item: Item) => void;
}

export function useItemColumns({ onEdit, onDelete }: ItemColumnsOptions): DataTableColumn<Item>[] {
  const t = useT(['items', 'common']);
  const format = useFormat();

  const column = createColumns<Item>();

  return column.columns([
    column.accessor('name', {
      header: t('items:columns.name'),
      cell: ({ row }) => (
        <Link
          to="/example-page/$itemId"
          params={{ itemId: row.original.id }}
          className="font-medium underline-offset-4 hover:underline"
        >
          {row.original.name}
        </Link>
      ),
    }),
    column.accessor('status', {
      header: t('items:columns.status'),
      enableSorting: false,
      cell: ({ row }) => (
        <Badge variant={row.original.status === 'active' ? 'default' : 'secondary'}>
          {t(row.original.status === 'active' ? 'items:statusActive' : 'items:statusInactive')}
        </Badge>
      ),
    }),
    column.accessor('createdAt', {
      header: t('items:columns.createdAt'),
      cell: ({ row }) => format.date(row.original.createdAt),
    }),
    column.display({
      id: 'actions',
      enableSorting: false,
      header: () => <span className="sr-only">{t('common:actions')}</span>,
      cell: ({ row }) => (
        <RoleGate roles={[roles.admin]}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t('common:actions')}>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => onEdit(row.original)}>
                {t('common:edit')}
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive" onSelect={() => onDelete(row.original)}>
                {t('common:delete')}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </RoleGate>
      ),
    }),
  ]);
}
