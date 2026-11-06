import { Link, useRouter } from '@tanstack/react-router';
import { Command } from 'lucide-react';
import type { ComponentProps } from 'react';
import app from '@/app/config/app.json';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/shared/components/ui/sidebar';
import { useLocale } from '@/shared/hooks/use-locale';
import { NavMain } from './nav-main';

/** Navigation is generated from each route's staticData.nav; nothing to edit per page. */
export function AppSidebar(props: Omit<ComponentProps<typeof Sidebar>, 'side'>) {
  const { dir } = useLocale();
  const router = useRouter();
  const { isMobile, setOpenMobile } = useSidebar();

  const items = Object.values(router.routesByPath)
    .flatMap((route) => {
      const data = route.options.staticData;
      return data?.nav
        ? [
            {
              to: route.fullPath,
              label: data.nav.label,
              icon: data.nav.icon,
              order: data.nav.order ?? 100,
            },
          ]
        : [];
    })
    .sort((a, b) => a.order - b.order);

  return (
    <Sidebar
      side={dir === 'rtl' ? 'right' : 'left'}
      collapsible="icon"
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <SidebarHeader className="p-3 pb-0 group-data-[collapsible=icon]:p-2 group-data-[collapsible=icon]:pb-0">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link to="/" onClick={() => isMobile && setOpenMobile(false)}>
                {/* Brand mark: replace the icon with the project logo. */}
                <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                  <Command className="size-4" />
                </div>
                <span className="truncate font-semibold">{app.appName}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={items} />
      </SidebarContent>
    </Sidebar>
  );
}
