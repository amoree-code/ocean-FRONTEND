import { Link, useRouterState } from '@tanstack/react-router';
import type { LucideIcon } from 'lucide-react';
import { useLocale } from '@/app/providers/locale-provider';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/shared/components/ui/sidebar';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const trimSlash = (path: string) => (path.length > 1 ? path.replace(/\/$/, '') : path);

/** `/items` is active on `/items` and `/items/42`, never on `/items-archive`. */
const isNavActive = (pathname: string, to: string) => {
  const current = trimSlash(pathname);
  const target = trimSlash(to);
  return target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`);
};

export function NavMain({ items }: { items: NavItem[] }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const { isMobile, setOpenMobile } = useSidebar();
  const { dir } = useLocale();

  return (
    <SidebarGroup className="p-3 group-data-[collapsible=icon]:p-2">
      <SidebarGroupContent>
        <SidebarMenu className="gap-2">
          {items.map(({ to, label, icon: Icon }) => (
            <SidebarMenuItem key={to}>
              <SidebarMenuButton
                asChild
                isActive={isNavActive(pathname, to)}
                tooltip={{
                  children: label,
                  side: dir === 'rtl' ? 'left' : 'right',
                }}
              >
                <Link to={to} onClick={() => isMobile && setOpenMobile(false)}>
                  <Icon />
                  <span>{label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
