import { useRouter } from '@tanstack/react-router';
import type { ComponentProps } from 'react';
import { Sidebar, SidebarContent, SidebarFooter } from '@/shared/components/ui/sidebar';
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
      className="top-(--header-height) h-[calc(100svh-var(--header-height))]!"
      {...props}
    >
      <SidebarContent>
        <NavMain items={items} />
      </SidebarContent>
      <SidebarFooter className="p-3">
        <NavUser user={user} onLogout={onLogout} />
      </SidebarFooter>
    </Sidebar>
  );
}
