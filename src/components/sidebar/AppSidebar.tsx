import { Link } from '@tanstack/react-router';
import { Command } from 'lucide-react';
import type { ComponentProps } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar';
import { env } from '@/env';
import { useLocale } from '@/provider/locale-provider';
import { NavMain } from './NavMain';
import { NavUser, type NavUserData } from './NavUser';
import { sidebarData } from './sidebarData';

/** Navigation comes from `sidebarData`; a new page is one line there. */
export function AppSidebar({
  user,
  ...props
}: Omit<ComponentProps<typeof Sidebar>, 'side'> & { user?: NavUserData }) {
  const { dir, t } = useLocale();
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <Sidebar
      side={dir === 'rtl' ? 'right' : 'left'}
      collapsible="icon"
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <SidebarHeader className="border-sidebar-border border-b">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/" onClick={() => isMobile && setOpenMobile(false)}>
                {/* Brand mark: replace the icon with the project logo. */}
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <span className="truncate font-semibold">{env.VITE_APP_NAME}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain groups={sidebarData.navMain} />
      </SidebarContent>
      {user ? (
        <SidebarFooter className="border-sidebar-border border-t">
          <NavUser user={user} />
        </SidebarFooter>
      ) : null}
      <SidebarRail aria-label={t('nav.toggle_sidebar')} title={t('nav.toggle_sidebar')} />
    </Sidebar>
  );
}
