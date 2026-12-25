import { LayoutDashboard, ListChecks, type LucideIcon } from 'lucide-react';
import type { TranslationKey } from '@/lib/i18n';

/** A link to a page. Labels are translation keys; `NavMain` and `SiteHeader` translate them. */
export interface NavLink {
  to: string;
  label: TranslationKey;
}

/** One row of the sidebar: a page, or a section that opens to show its pages. */
export type NavItem = { icon: LucideIcon } & (
  | (NavLink & { items?: never })
  | { label: TranslationKey; items: NavLink[]; to?: never }
);

export interface NavGroup {
  /** The small heading above the rows. */
  label?: TranslationKey;
  items: NavItem[];
}

/** The navigation, in the order it is shown. This is the one place a page is added to the sidebar. */
export const sidebarData: { navMain: NavGroup[] } = {
  navMain: [
    {
      label: 'nav.group_main',
      items: [
        { to: '/', label: 'nav.home', icon: LayoutDashboard },
        { to: '/example', label: 'nav.example', icon: ListChecks },
      ],
    },
  ],
};

const trimSlash = (path: string) => (path.length > 1 ? path.replace(/\/$/, '') : path);

/** `/items` matches `/items` and `/items/42`, never `/items-archive`. */
const matches = (pathname: string, to: string) => {
  const current = trimSlash(pathname);
  const target = trimSlash(to);
  return target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`);
};

/** The one link the pathname belongs to: the most specific, so `/items/new` wins over `/items`. */
export const activeNavLink = (pathname: string): NavLink | undefined =>
  sidebarData.navMain
    .flatMap((group) => group.items)
    .flatMap((item): NavLink[] => item.items ?? [item])
    .filter((link) => matches(pathname, link.to))
    .sort((a, b) => b.to.length - a.to.length)[0];
