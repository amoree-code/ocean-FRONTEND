import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/shared/components/ui/field';
import { Input } from '@/shared/components/ui/input';
import { useKeyT, useT } from '@/shared/i18n/use-t';
import { errorMessageKey } from '@/shared/lib/http/normalize-error';
import { useCompleteSignIn } from '@/shared/lib/user/use-complete-sign-in';
import { type RegisterInput, registerSchema } from '../-schemas/register.schema';
import { register } from '../-services/register.service';

export function RegisterForm() {
  const t = useT(['auth', 'errors']);
  const keyT = useKeyT();
  const completeSignIn = useCompleteSignIn();
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });
  const mutation = useMutation({
    mutationFn: register,
    onSuccess: ({ accessToken }) => completeSignIn(accessToken),
  });
  const { errors } = form.formState;

  const fields = [
    { name: 'name', label: 'auth:name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'auth:email', type: 'email', autoComplete: 'email' },
    { name: 'password', label: 'auth:password', type: 'password', autoComplete: 'new-password' },
    {
      name: 'confirmPassword',
      label: 'auth:confirmPassword',
      type: 'password',
      autoComplete: 'new-password',
    },
  ] as const;

  return (
    <Card className="gap-6 py-8 *:data-[slot=card-content]:px-8 *:data-[slot=card-header]:px-8">
      <CardHeader>
        <CardTitle className="text-2xl">{t('auth:registerTitle')}</CardTitle>
        <CardDescription className="text-base">{t('auth:registerSubtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form noValidate onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
          <FieldGroup>
            {fields.map(({ name, label, type, autoComplete }) => (
              <Field key={name} data-invalid={!!errors[name]}>
                <FieldLabel htmlFor={name}>{t(label)}</FieldLabel>
                <Input id={name} type={type} autoComplete={autoComplete} {...form.register(name)} />
                {name === 'password' && !errors.password ? (
                  <FieldDescription>{t('auth:passwordHint')}</FieldDescription>
                ) : null}
                {errors[name]?.message ? (
                  <FieldError>{keyT(errors[name].message)}</FieldError>
                ) : null}
              </Field>
            ))}
            {mutation.isError ? (
              <FieldError role="alert">
                {errorMessageKey(mutation.error) === 'errors:validation'
                  ? t('auth:emailTaken')
                  : t(errorMessageKey(mutation.error))}
              </FieldError>
            ) : null}
            <Field>
              <Button type="submit" disabled={mutation.isPending}>
                {t('auth:registerSubmit')}
              </Button>
              <FieldDescription className="text-center">
                {t('auth:haveAccount')}{' '}
                <Link to="/login" search={{ redirect: undefined }}>
                  {t('auth:signIn')}
                </Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
