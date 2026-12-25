import type { LucideIcon } from 'lucide-react';
import type { ComponentType } from 'react';
import type { TranslationKey } from '@/lib/i18n';

export const EXAMPLE_STATUSES = ['ACTIVE', 'ARCHIVED'] as const;

export type ExampleStatus = (typeof EXAMPLE_STATUSES)[number];

export interface ExampleItem {
  id: string;
  name: string;
  status: ExampleStatus;
  createdAt: string;
}

/** What every action component gets: the row it acts on, and the way to close itself. */
export interface ExampleActionProps {
  item: ExampleItem;
  onClose: () => void;
}

/**
 * One row action, owned by one folder in `ACTIONS/`: its menu entry and the dialog the row renders
 * while it is the selected one.
 */
export interface ExampleAction {
  id: string;
  icon: LucideIcon;
  labelKey: TranslationKey;
  variant?: 'destructive';
  Component: ComponentType<ExampleActionProps>;
}
