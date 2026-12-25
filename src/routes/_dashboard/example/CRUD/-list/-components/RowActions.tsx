import { EllipsisVertical } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLocale } from '@/provider/locale-provider';
import { deleteExampleAction } from '../../../ACTIONS/-Delete';
import { editExampleNameAction } from '../../../ACTIONS/-EditName';
import type { ExampleAction, ExampleItem } from '../type';

/** Each action lives in its own folder. Add one here to put it in the menu. */
const ACTIONS: ExampleAction[] = [editExampleNameAction, deleteExampleAction];

export function ExampleRowActions({ item }: { item: ExampleItem }) {
  const { t } = useLocale();
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = ACTIONS.find((action) => action.id === activeId);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label={t('example.actions.menu')}>
            <EllipsisVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-auto min-w-40">
          {ACTIONS.map(({ id, icon: Icon, labelKey, variant }) => (
            <DropdownMenuItem key={id} variant={variant} onSelect={() => setActiveId(id)}>
              <Icon />
              {t(labelKey)}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* The action's dialog lives outside the menu, which unmounts its items when it closes. */}
      {active ? <active.Component item={item} onClose={() => setActiveId(null)} /> : null}
    </>
  );
}
