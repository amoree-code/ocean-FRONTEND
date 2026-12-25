import { Link, useRouterState } from '@tanstack/react-router';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { useLocale } from '@/provider/locale-provider';
import { isNavActive, type NavItem } from './sidebarData';

export function NavMain({ items }: { items: NavItem[] }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const { isMobile, setOpenMobile } = useSidebar();
  const { dir, t } = useLocale();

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
                  children: t(label),
                  side: dir === 'rtl' ? 'left' : 'right',
                }}
              >
                <Link to={to} onClick={() => isMobile && setOpenMobile(false)}>
                  <Icon />
                  <span>{t(label)}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
