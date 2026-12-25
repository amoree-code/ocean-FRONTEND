import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Pencil } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useLocale } from '@/provider/locale-provider';
import { apiErrorKey } from '@/shared/helpers/apiErrors';
import { keysQuery } from '@/shared/helpers/keys';
import type { ExampleAction, ExampleActionProps } from '../../CRUD/-list/type';
import { type EditExampleNameValues, editExampleNameSchema } from './schema';
import { updateExampleName } from './services';

function EditExampleName({ item, onClose }: ExampleActionProps) {
  const { t } = useLocale();
  const queryClient = useQueryClient();
  const form = useForm<EditExampleNameValues>({
    resolver: zodResolver(editExampleNameSchema(t)),
    defaultValues: { name: item.name },
  });
  const { errors } = form.formState;
  const update = useMutation({
    mutationFn: ({ name }: EditExampleNameValues) => updateExampleName(item.id, name),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [keysQuery.ListExample] }),
  });

  const onSubmit = form.handleSubmit((values) =>
    update.mutate(values, {
      onSuccess: () => {
        toast.success(t('example.toast.name_changed'), { description: values.name });
        onClose();
      },
    }),
  );

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('example.actions.edit_name')}</DialogTitle>
          <DialogDescription>
            {t('example.edit_name.description', { name: item.name })}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} noValidate className="contents">
          <FieldGroup>
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="edit-name">{t('example.fields.name')}</FieldLabel>
              <Input
                id="edit-name"
                placeholder={t('example.placeholders.name')}
                autoComplete="off"
                aria-invalid={!!errors.name}
                {...form.register('name')}
              />
              <FieldError errors={[errors.name]} />
            </Field>
            {update.error ? <FieldError>{t(apiErrorKey(update.error))}</FieldError> : null}
          </FieldGroup>
          <DialogFooter>
            <Button
              size="sm"
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={update.isPending}
            >
              {t('common.cancel')}
            </Button>
            <Button size="sm" type="submit" disabled={update.isPending}>
              {update.isPending ? t('common.saving') : t('common.save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export const editExampleNameAction: ExampleAction = {
  id: 'edit_name',
  icon: Pencil,
  labelKey: 'example.actions.edit_name',
  Component: EditExampleName,
};
