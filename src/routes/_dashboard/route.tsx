import { createFileRoute, Outlet } from '@tanstack/react-router';
import { DashboardLayout } from '@/shared/components/layout/dashboard-layout';

export const Route = createFileRoute('/_dashboard')({
  component: () => (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  ),
});
