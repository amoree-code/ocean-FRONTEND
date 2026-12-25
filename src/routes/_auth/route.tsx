import { createFileRoute, Outlet } from '@tanstack/react-router';
import { Command } from 'lucide-react';
import { env } from '@/env';

export const Route = createFileRoute('/_auth')({
  component: AuthLayout,
});

// The page around every signed-out form: the dashboard background, the brand, and one narrow column.
function AuthLayout() {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex items-center gap-2 self-center font-medium">
          {/* Brand mark: replace the icon with the project logo. */}
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <Command className="size-4" />
          </div>
          {env.VITE_APP_NAME}
        </div>
        <Outlet />
      </div>
    </div>
  );
}
