import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { ERROR_TOAST_DURATION } from '@/components/common/AppToaster';
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/provider/locale-provider';
import { apiErrorKey } from '@/shared/helpers/apiErrors';
import { keysQuery } from '@/shared/helpers/keys';
import type { ExampleAction, ExampleActionProps } from '../../CRUD/-list/type';
import { deleteExample } from './services';

function DeleteExample({ item, onClose }: ExampleActionProps) {
  const { t } = useLocale();
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: () => deleteExample(item.id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [keysQuery.ListExample] }),
  });

  const onDelete = () =>
    remove.mutate(undefined, {
      onSuccess: () => {
        toast.success(t('example.toast.deleted'), { description: item.name });
        onClose();
      },
      onError: (error) => toast.error(t(apiErrorKey(error)), { duration: ERROR_TOAST_DURATION }),
    });

  return (
    <AlertDialog open onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t('example.actions.delete')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('example.delete.description', { name: item.name })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="sm" disabled={remove.isPending}>
            {t('common.cancel')}
          </AlertDialogCancel>
          <Button size="sm" variant="destructive" onClick={onDelete} disabled={remove.isPending}>
            {t('example.actions.delete')}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export const deleteExampleAction: ExampleAction = {
  id: 'delete',
  icon: Trash2,
  labelKey: 'example.actions.delete',
  variant: 'destructive',
  Component: DeleteExample,
};
