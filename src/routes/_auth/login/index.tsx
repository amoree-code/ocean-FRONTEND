import { createFileRoute } from '@tanstack/react-router';
import { env } from '@/app/config/env';
import { LoginForm } from './-components/login-form';
import { loginSearchSchema } from './-schemas/login.schema';

export const Route = createFileRoute('/_auth/login/')({
  validateSearch: loginSearchSchema,
  component: LoginRoute,
});

function LoginRoute() {
  const { redirect } = Route.useSearch();
  return <LoginForm redirectTo={redirect} showHint={env.VITE_API_MOCK} />;
}
