import { LayoutDashboard, ListChecks, type LucideIcon } from 'lucide-react';
import type { TranslationKey } from '@/lib/i18n';

export interface NavItem {
  /** The route this entry points at. */
  to: string;
  /** Translation key of the label; `NavMain` and `SiteHeader` translate it. */
  label: TranslationKey;
  icon: LucideIcon;
}

/** The navigation, in the order it is shown. This is the one place a page is added to the sidebar. */
export const sidebarData: { navMain: NavItem[] } = {
  navMain: [
    { to: '/', label: 'nav.home', icon: LayoutDashboard },
    { to: '/example', label: 'nav.example', icon: ListChecks },
  ],
};

const trimSlash = (path: string) => (path.length > 1 ? path.replace(/\/$/, '') : path);

/** `/items` is active on `/items` and `/items/42`, never on `/items-archive`. */
export const isNavActive = (pathname: string, to: string) => {
  const current = trimSlash(pathname);
  const target = trimSlash(to);
  return target === '/' ? current === '/' : current === target || current.startsWith(`${target}/`);
};

/** The label key of the page the pathname is on, for the header title. */
export const navLabelFor = (pathname: string): TranslationKey | undefined =>
  [...sidebarData.navMain]
    .sort((a, b) => b.to.length - a.to.length)
    .find((item) => isNavActive(pathname, item.to))?.label;
