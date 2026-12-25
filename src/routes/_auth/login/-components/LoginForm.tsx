import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel, FieldSeparator } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useLocale } from '@/provider/locale-provider';

/**
 * The shadcn `login-03` block: the look only. Nothing is validated, sent or stored, and the
 * link points back here. A project adds its own schema, service and link when it adds auth.
 */
export function LoginForm() {
  const { t } = useLocale();

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">{t('login.title')}</CardTitle>
        <CardDescription>{t('login.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Without this the browser would submit the form and put the password in the URL. */}
        <form onSubmit={(event) => event.preventDefault()}>
          <FieldGroup>
            <Field>
              <Button variant="outline" type="button">
                <GoogleLogo />
                {t('login.with_google')}
              </Button>
            </Field>
            <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
              {t('login.or')}
            </FieldSeparator>
            <Field>
              <FieldLabel htmlFor="email">{t('login.email')}</FieldLabel>
              <Input
                id="email"
                type="email"
                dir="ltr"
                autoComplete="email"
                placeholder="m@example.com"
                required
              />
            </Field>
            <Field>
              <div className="flex items-center">
                <FieldLabel htmlFor="password">{t('login.password')}</FieldLabel>
                <Link to="/login" className="ms-auto text-sm underline-offset-4 hover:underline">
                  {t('login.forgot_password')}
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder={t('login.password_placeholder')}
                required
              />
            </Field>
            <Field>
              <Button type="submit">{t('login.submit')}</Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}

function GoogleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path
        d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
        fill="currentColor"
      />
    </svg>
  );
}
