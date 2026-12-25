import { Link, useRouterState } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { useLocale } from '@/provider/locale-provider';
import { activeNavLink, type NavGroup, type NavItem } from './sidebarData';

/** A bar on the start edge marks the current row, so it does not rely on a faint background alone. */
const ROW_CLASS =
  'relative before:absolute before:inset-y-2 before:start-0 before:w-0.5 before:rounded-full data-active:before:bg-sidebar-primary';

const iconClass = (isActive: boolean) => (isActive ? undefined : 'text-muted-foreground');

type NavPage = Extract<NavItem, { to: string }>;
type NavSection = Exclude<NavItem, NavPage>;

export function NavMain({ groups }: { groups: NavGroup[] }) {
  const { t } = useLocale();
  const activeTo = useRouterState({
    select: (state) => activeNavLink(state.location.pathname)?.to,
  });

  return groups.map(({ label, items }) => (
    <SidebarGroup key={label ?? items[0]?.label}>
      {label ? <SidebarGroupLabel>{t(label)}</SidebarGroupLabel> : null}
      <SidebarGroupContent>
        <SidebarMenu className="gap-1">
          {items.map((item) =>
            item.items ? (
              <SectionRow key={item.label} item={item} activeTo={activeTo} />
            ) : (
              <PageRow key={item.to} item={item} isActive={item.to === activeTo} />
            ),
          )}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  ));
}

/** The collapsed sidebar names a row in a tooltip, on the page's side. */
function useRowTooltip(label: NavItem['label']) {
  const { dir, t } = useLocale();
  return { children: t(label), side: dir === 'rtl' ? 'left' : 'right' } as const;
}

function PageRow({ item, isActive }: { item: NavPage; isActive: boolean }) {
  const { t } = useLocale();
  const { isMobile, setOpenMobile } = useSidebar();
  const tooltip = useRowTooltip(item.label);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={isActive} tooltip={tooltip} className={ROW_CLASS}>
        <Link to={item.to} onClick={() => isMobile && setOpenMobile(false)}>
          <item.icon className={iconClass(isActive)} />
          <span>{t(item.label)}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function SectionRow({ item, activeTo }: { item: NavSection; activeTo: string | undefined }) {
  const { t } = useLocale();
  const { isMobile, state, setOpen, setOpenMobile } = useSidebar();
  const tooltip = useRowTooltip(item.label);
  const hasActive = item.items.some((link) => link.to === activeTo);
  const [expanded, setExpanded] = useState(hasActive);

  const iconOnly = state === 'collapsed' && !isMobile;
  // The row stands in for the current page while that page's own link is hidden.
  const isActive = hasActive && (iconOnly || !expanded);

  // An icon-only sidebar has no room for the pages: open the sidebar to show them.
  const handleOpenChange = (next: boolean) => {
    if (iconOnly) setOpen(true);
    setExpanded(iconOnly || next);
  };

  return (
    <Collapsible asChild open={expanded} onOpenChange={handleOpenChange}>
      <SidebarMenuItem className="group/section">
        <CollapsibleTrigger asChild>
          <SidebarMenuButton isActive={isActive} tooltip={tooltip} className={ROW_CLASS}>
            <item.icon className={iconClass(hasActive)} />
            <span>{t(item.label)}</span>
            <ChevronRight className="text-muted-foreground ms-auto transition-transform group-data-[state=open]/section:rotate-90 rtl:rotate-180 rtl:group-data-[state=open]/section:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.items.map((link) => (
              <SidebarMenuSubItem key={link.to}>
                <SidebarMenuSubButton asChild isActive={link.to === activeTo}>
                  <Link to={link.to} onClick={() => isMobile && setOpenMobile(false)}>
                    <span>{t(link.label)}</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
