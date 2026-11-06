import type { CSSProperties, ReactNode } from 'react';
import { SidebarInset, SidebarProvider } from '@/shared/components/ui/sidebar';
import { AppSidebar } from './app-sidebar';
import { mainScrollId } from './main-scroll';
import type { NavUserData } from './nav-user';
import { SiteHeader } from './site-header';

const layoutVars = {
  '--sidebar-width': 'var(--layout-sidebar-width)',
  '--header-height': 'var(--layout-header-height)',
} as CSSProperties;

// The shadcn sidebar writes its open/collapsed state to this cookie; read it back so it survives reloads.
const sidebarDefaultOpen = () => !document.cookie.split('; ').includes('sidebar_state=false');

// Structure of the shadcn "sidebar-16" block: a full-width header on top, the sidebar below it,
// and a flush (margin-free) SidebarInset for the page. App shell: the window never scrolls,
// only the SidebarInset does, so the header and the fixed sidebar never drift from the page
// (including the macOS overscroll bounce).
export function DashboardLayout({
  user,
  children,
}: {
  /** Shown as the user widget at the bottom of the sidebar. Omit it to hide the widget. */
  user?: NavUserData;
  children: ReactNode;
}) {
  return (
    <SidebarProvider
      className="h-svh flex-col overflow-hidden"
      style={layoutVars}
      defaultOpen={sidebarDefaultOpen()}
    >
      <SiteHeader />{' '}
      <div className="flex min-h-0 flex-1">
        <AppSidebar user={user} />
        <SidebarInset
          id={mainScrollId}
          data-scroll-restoration-id={mainScrollId}
          className="overflow-y-auto overscroll-contain"
        >
          <div className="@container/main page-container">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
