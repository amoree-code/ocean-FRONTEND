import { Link, useRouter } from '@tanstack/react-router';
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
  useSidebar,
} from '@/shared/components/ui/sidebar';
import { useLocale } from '@/shared/i18n/use-locale';
import { useT } from '@/shared/i18n/use-t';
import { hasAnyRole } from '@/shared/lib/access/has-role';
import type { User } from '@/shared/lib/user/user.types';
import { NavMain } from './nav-main';
import { NavUser } from './nav-user';

interface AppSidebarProps extends Omit<ComponentProps<typeof Sidebar>, 'side'> {
  user: User;
  onLogout: () => void;
}

/** Navigation is generated from each route's staticData.nav; nothing to edit per page. */
export function AppSidebar({ user, onLogout, ...props }: AppSidebarProps) {
  const t = useT(['common', 'navigation']);
  const { dir } = useLocale();
  const router = useRouter();
  const { isMobile, setOpenMobile } = useSidebar();

  const items = Object.values(router.routesByPath)
    .flatMap((route) => {
      const data = route.options.staticData;
      return data?.nav && hasAnyRole(user, data.roles)
        ? [
            {
              to: route.fullPath,
              label: t(data.nav.labelKey),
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
                <span className="truncate font-semibold">{t('common:appName')}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={items} />
      </SidebarContent>
      <SidebarFooter className="p-3 group-data-[collapsible=icon]:p-2">
        <NavUser user={user} onLogout={onLogout} />
      </SidebarFooter>
    </Sidebar>
  );
}
