import type { CSSProperties, ReactNode } from 'react';
import { SidebarInset, SidebarProvider } from '@/shared/components/ui/sidebar';
import type { User } from '@/shared/lib/user/user.types';
import { AppSidebar } from './app-sidebar';
import { SiteHeader } from './site-header';

const layoutVars = {
  '--sidebar-width': 'var(--layout-sidebar-width)',
  '--header-height': 'var(--layout-header-height)',
} as CSSProperties;

// Structure of the shadcn "sidebar-16" block: a sticky full-width header on top,
// the sidebar below it, and a flush (margin-free) SidebarInset for the page.
export function DashboardLayout({
  user,
  onLogout,
  children,
}: {
  user: User;
  onLogout: () => void;
  children: ReactNode;
}) {
  return (
    <SidebarProvider className="flex flex-col" style={layoutVars}>
      <SiteHeader />
      <div className="flex flex-1">
        <AppSidebar user={user} onLogout={onLogout} />
        <SidebarInset>
          <div className="@container/main page-container">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
