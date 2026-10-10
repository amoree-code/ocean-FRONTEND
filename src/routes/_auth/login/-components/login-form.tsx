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
import { useT } from '@/shared/i18n/use-t';
import { errorMessageKey } from '@/shared/lib/http/normalize-error';
import { useCompleteSignIn } from '@/shared/lib/user/use-complete-sign-in';
import { type LoginInput, loginSchema } from '../-schemas/login.schema';
import { login } from '../-services/login.service';

// Dev-only hint for the MSW accounts in src/mocks/handlers/auth.ts. Delete with the mocks.
const mockAccounts = ['admin@example.com / admin123', 'user@example.com / user123'];

export function LoginForm({ redirectTo, showHint }: { redirectTo?: string; showHint: boolean }) {
  const t = useT(['auth', 'errors']);
  const completeSignIn = useCompleteSignIn();
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });
  const mutation = useMutation({
    mutationFn: login,
    onSuccess: ({ accessToken }) => completeSignIn(accessToken, redirectTo),
  });
  const { errors } = form.formState;

  return (
    <Card className="gap-6 py-8 *:data-[slot=card-content]:px-8 *:data-[slot=card-header]:px-8">
      <CardHeader>
        <CardTitle className="text-2xl">{t('auth:title')}</CardTitle>
        <CardDescription className="text-base">{t('auth:subtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form noValidate onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
          <FieldGroup>
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">{t('auth:email')}</FieldLabel>
              <Input id="email" type="email" autoComplete="username" {...form.register('email')} />
              {errors.email?.message ? <FieldError>{t(errors.email.message)}</FieldError> : null}
            </Field>
            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor="password">{t('auth:password')}</FieldLabel>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                {...form.register('password')}
              />
              {errors.password?.message ? (
                <FieldError>{t(errors.password.message)}</FieldError>
              ) : null}
            </Field>
            {mutation.isError ? (
              <FieldError role="alert">
                {errorMessageKey(mutation.error) === 'errors:unauthorized'
                  ? t('auth:invalid')
                  : t(errorMessageKey(mutation.error))}
              </FieldError>
            ) : null}
            <Field>
              <Button type="submit" disabled={mutation.isPending}>
                {t('auth:submit')}
              </Button>
              <FieldDescription className="text-center">
                {t('auth:noAccount')} <Link to="/register">{t('auth:signUp')}</Link>
              </FieldDescription>
              {showHint ? (
                <FieldDescription className="text-center">
                  {t('auth:demoHint')}
                  {/* Latin credentials stay left-to-right so Arabic text cannot reorder them. */}
                  {mockAccounts.map((account) => (
                    <bdi key={account} dir="ltr" className="block">
                      {account}
                    </bdi>
                  ))}
                </FieldDescription>
              ) : null}
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
