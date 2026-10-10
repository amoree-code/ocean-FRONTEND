import { useSuspenseQuery } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { roles } from '@/app/config/roles';
import { RoleGate } from '@/shared/components/access/role-gate';
import { Button } from '@/shared/components/ui/button';
import { useT } from '@/shared/i18n/use-t';
import { errorMessageKey } from '@/shared/lib/http/normalize-error';
import { useCreateItem, useDeleteItem, useUpdateItem } from '../-queries/item.mutations';
import { itemListOptions } from '../-queries/item.queries';
import type { ItemFormValues } from '../-schemas/item-form.schema';
import type { ItemSearch } from '../-schemas/item-search.schema';
import type { Item } from '../-types/item.types';
import { DeleteItemDialog } from './delete-item-dialog';
import { ItemFilter } from './item-filter';
import { ItemForm } from './item-form';
import { ItemTable } from './item-table';

interface ItemPageProps {
  search: ItemSearch;
  onSearchChange: (patch: Partial<ItemSearch>) => void;
}

type FormState = { mode: 'create' } | { mode: 'edit'; item: Item } | null;

export function ItemPage({ search, onSearchChange }: ItemPageProps) {
  const t = useT(['items', 'errors']);
  const { data } = useSuspenseQuery(itemListOptions(search));
  const [formState, setFormState] = useState<FormState>(null);
  const [deleting, setDeleting] = useState<Item | null>(null);
  // A bookmarked or stale ?page beyond the last page goes back to the last page.
  useEffect(() => {
    if (data.total > 0 && search.page > data.pageCount) onSearchChange({ page: data.pageCount });
  }, [data.total, data.pageCount, search.page, onSearchChange]);
  const createMutation = useCreateItem();
  const updateMutation = useUpdateItem();
  const deleteMutation = useDeleteItem();

  async function handleSubmit(values: ItemFormValues) {
    try {
      if (formState?.mode === 'edit') {
        await updateMutation.mutateAsync({ id: formState.item.id, input: values });
        toast.success(t('items:updateSuccess'));
      } else {
        await createMutation.mutateAsync(values);
        toast.success(t('items:createSuccess'));
      }
      setFormState(null);
    } catch (error) {
      toast.error(t(errorMessageKey(error)));
    }
  }

  async function handleDelete() {
    if (!deleting) return;
    try {
      await deleteMutation.mutateAsync(deleting.id);
      toast.success(t('items:deleteSuccess'));
    } catch (error) {
      toast.error(t(errorMessageKey(error)));
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="flex flex-col gap-(--page-gap)">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{t('items:title')}</h1>
          <p className="text-muted-foreground text-sm">{t('items:description')}</p>
        </div>
        <RoleGate roles={[roles.admin]}>
          <Button onClick={() => setFormState({ mode: 'create' })}>
            <Plus />
            {t('items:create')}
          </Button>
        </RoleGate>
      </div>

      <ItemFilter search={search} onChange={onSearchChange} />
      <ItemTable
        data={data}
        search={search}
        onSearchChange={onSearchChange}
        onEdit={(item) => setFormState({ mode: 'edit', item })}
        onDelete={setDeleting}
      />

      {formState ? (
        <ItemForm
          open
          title={formState.mode === 'edit' ? t('items:edit') : t('items:create')}
          initialValues={formState.mode === 'edit' ? formState.item : undefined}
          isSubmitting={createMutation.isPending || updateMutation.isPending}
          onSubmit={handleSubmit}
          onOpenChange={(open) => !open && setFormState(null)}
        />
      ) : null}
      <DeleteItemDialog
        itemName={deleting?.name ?? null}
        onConfirm={handleDelete}
        onOpenChange={(open) => !open && setDeleting(null)}
      />
    </div>
  );
}
