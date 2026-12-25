import { createFileRoute, Outlet } from '@tanstack/react-router';
import type { CSSProperties } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { AppSidebar } from '@/components/sidebar/AppSidebar';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { mainScrollId } from '@/shared/helpers/mainScroll';

export const Route = createFileRoute('/_dashboard')({
  component: DashboardLayout,
});

// Placeholder shown in the sidebar footer. Replace it with the signed-in user from the project's auth.
const user = { name: 'User Name', email: 'user@example.com' };

const layoutVars = {
  '--sidebar-width': 'var(--layout-sidebar-width)',
  '--header-height': 'var(--layout-header-height)',
} as CSSProperties;

// The shadcn sidebar writes its open/collapsed state to this cookie; read it back so it survives reloads.
const sidebarDefaultOpen = () => !document.cookie.split('; ').includes('sidebar_state=false');

// Structure of the shadcn "sidebar-16" block: a full-width header on top, the sidebar below it,
// and a flush SidebarInset for the page. App shell: the window never scrolls, only the SidebarInset
// does, so the header and the fixed sidebar never drift from the page.
function DashboardLayout() {
  return (
    <SidebarProvider
      className="h-svh flex-col overflow-hidden"
      style={layoutVars}
      defaultOpen={sidebarDefaultOpen()}
    >
      <SiteHeader />
      <div className="flex min-h-0 flex-1">
        <AppSidebar user={user} />
        <SidebarInset
          id={mainScrollId}
          data-scroll-restoration-id={mainScrollId}
          className="overflow-y-auto overscroll-contain"
        >
          <div className="@container/main page-container">
            <Outlet />
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
