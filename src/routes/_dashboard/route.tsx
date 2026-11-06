import { createFileRoute, Outlet } from '@tanstack/react-router';
import { DashboardLayout } from '@/shared/components/layout/dashboard-layout';

// Placeholder shown in the sidebar footer. Replace it with the signed-in user from the project's auth.
const user = { name: 'User Name', email: 'user@example.com' };

export const Route = createFileRoute('/_dashboard')({
  component: () => (
    <DashboardLayout user={user}>
      <Outlet />
    </DashboardLayout>
  ),
});
