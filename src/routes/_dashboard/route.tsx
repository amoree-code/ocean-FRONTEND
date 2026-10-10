import { useQueryClient } from '@tanstack/react-query';
import { createFileRoute, Outlet, useNavigate } from '@tanstack/react-router';
import { DashboardLayout } from '@/shared/components/layout/dashboard-layout';
import { requireAuthenticated } from '@/shared/lib/guards/require-authenticated';
import { logout } from '@/shared/lib/user/logout';

export const Route = createFileRoute('/_dashboard')({
  // Child routes read `context.user`.
  beforeLoad: async ({ context, location }) => ({
    user: await requireAuthenticated(context.queryClient, location.href),
  }),
  component: DashboardRoute,
});

function DashboardRoute() {
  const { user } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    queryClient.clear();
    await navigate({ to: '/login' });
  }

  return (
    <DashboardLayout user={user} onLogout={handleLogout}>
      <Outlet />
    </DashboardLayout>
  );
}
