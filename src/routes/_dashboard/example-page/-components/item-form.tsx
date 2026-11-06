import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';
import { useKeyT, useT } from '@/shared/i18n/use-t';
import { type ItemFormValues, itemFormSchema } from '../-schemas/item-form.schema';

interface ItemFormProps {
  open: boolean;
  title: string;
  initialValues?: ItemFormValues;
  isSubmitting: boolean;
  onSubmit: (values: ItemFormValues) => void;
  onOpenChange: (open: boolean) => void;
}

const emptyValues: ItemFormValues = { name: '', description: '', status: 'active' };

export function ItemForm({
  open,
  title,
  initialValues,
  isSubmitting,
  onSubmit,
  onOpenChange,
}: ItemFormProps) {
  const t = useT(['items', 'common']);
  const keyT = useKeyT();
  const form = useForm<ItemFormValues>({
    resolver: zodResolver(itemFormSchema),
    defaultValues: initialValues ?? emptyValues,
  });
  const { errors } = form.formState;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form noValidate className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="item-name">{t('items:form.name')}</Label>
            <Input id="item-name" {...form.register('name')} />
            {errors.name?.message ? (
              <p className="text-destructive text-sm">{keyT(errors.name.message)}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="item-description">{t('items:form.description')}</Label>
            <Input id="item-description" {...form.register('description')} />
          </div>
          <div className="space-y-2">
            <Label>{t('items:form.status')}</Label>
            <Controller
              control={form.control}
              name="status"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger aria-label={t('items:form.status')}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">{t('items:statusActive')}</SelectItem>
                    <SelectItem value="inactive">{t('items:statusInactive')}</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t('common:cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {t('common:save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
