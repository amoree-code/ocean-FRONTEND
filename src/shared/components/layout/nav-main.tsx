import { Link, useRouterState } from '@tanstack/react-router';
import type { LucideIcon } from 'lucide-react';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/shared/components/ui/sidebar';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const trimSlash = (path: string) => (path.length > 1 ? path.replace(/\/$/, '') : path);

export function NavMain({ items }: { items: NavItem[] }) {
  const pathname = trimSlash(useRouterState({ select: (state) => state.location.pathname }));

  return (
    <SidebarGroup className="p-3">
      <SidebarGroupContent>
        <SidebarMenu className="gap-2">
          {items.map(({ to, label, icon: Icon }) => {
            const target = trimSlash(to);
            const active = target === '/' ? pathname === '/' : pathname.startsWith(target);
            return (
              <SidebarMenuItem key={to}>
                <SidebarMenuButton asChild isActive={active} tooltip={label}>
                  <Link to={to}>
                    <Icon />
                    <span>{label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
