import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { keysQuery } from '@/lib/query';
import { useLocale } from '@/provider/locale-provider';
import { useValidatedForm } from '@/shared/handlers/validationError';
import { createExampleSchema } from './schema';
import { createExample } from './services';

export function CreateExample() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const form = useValidatedForm(createExampleSchema, { name: '' });
  const { errors } = form.formState;
  const create = useMutation({
    mutationFn: createExample,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [keysQuery.ListExample] }),
  });

  const close = () => {
    setOpen(false);
    form.reset();
  };

  const onSubmit = form.handleSubmit((values) =>
    create.mutate(values, {
      onSuccess: (item) => {
        toast.success(t('example.toast.created'), { description: item.name });
        close();
      },
    }),
  );

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? setOpen(true) : close())}>
      <DialogTrigger asChild>
        <Button>
          <Plus />
          {t('example.create.open')}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('example.create.title')}</DialogTitle>
          <DialogDescription>{t('example.create.description')}</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} noValidate className="contents">
          <FieldGroup>
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="create-name">{t('example.fields.name')}</FieldLabel>
              <Input
                id="create-name"
                placeholder={t('example.placeholders.name')}
                autoComplete="off"
                aria-invalid={!!errors.name}
                {...form.register('name')}
              />
              <FieldError errors={[errors.name]} />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <Button
              size="sm"
              type="button"
              variant="outline"
              onClick={close}
              disabled={create.isPending}
            >
              {t('common.cancel')}
            </Button>
            <Button size="sm" type="submit" disabled={create.isPending}>
              {create.isPending ? t('common.saving') : t('common.save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
