import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/shared/components/ui/alert-dialog';
import { useT } from '@/shared/i18n/use-t';

// Receives only what it needs (id and name), not the whole item.
interface DeleteItemDialogProps {
  itemName: string | null;
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
}

export function DeleteItemDialog({ itemName, onConfirm, onOpenChange }: DeleteItemDialogProps) {
  const t = useT(['items', 'common']);
  return (
    <AlertDialog open={itemName !== null} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t('items:deleteTitle')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('items:deleteText', { name: itemName })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{t('common:cancel')}</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onConfirm}>
            {t('common:delete')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
