import { ListFilter, RotateCcw, Search } from 'lucide-react';
import { type FormEvent, type ReactNode, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FieldGroup, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useLocale } from '@/provider/locale-provider';

/** The entry a dropdown shows for "no filter"; it never reaches the API. */
export const ALL = 'ALL';

interface FilterBarProps {
  /** The page's main text filter, always in sight; Enter applies it. Leave it out when there is none. */
  search?: {
    id: string;
    label: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    dir?: 'ltr';
  };
  /** How many of the sheet's filters the URL holds; the button shows the count. */
  activeCount: number;
  /** Whether anything is filtered at all (the search included): Reset shows only then. */
  isFiltered: boolean;
  /** Sends the draft to the URL. */
  onApply: () => void;
  /** Drops every filter. */
  onReset: () => void;
  /** The sheet closed without "apply": put the draft back to what the URL holds. */
  onDiscard: () => void;
  /** The other filters, one `Field` each with a visible label. Nothing here, no "Filters" button. */
  children?: ReactNode;
}

/**
 * The filter bar of every list page: the search box, a "Filters" button that opens the rest in a
 * sheet, and Reset. The page keeps its own draft and its own fields; this is only the layout.
 */
export function FilterBar({
  search,
  activeCount,
  isFiltered,
  onApply,
  onReset,
  onDiscard,
  children,
}: FilterBarProps) {
  const { t, dir, locale } = useLocale();
  const [open, setOpen] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onApply();
    setOpen(false);
  };

  const reset = () => {
    onReset();
    setOpen(false);
  };

  const onOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) onDiscard();
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {search ? (
        // A row of its own on a phone; beside the buttons from sm.
        <form onSubmit={submit} className="w-full sm:w-auto sm:max-w-sm sm:min-w-0 sm:flex-1">
          <FieldLabel className="sr-only" htmlFor={search.id}>
            {search.label}
          </FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              id={search.id}
              type="search"
              placeholder={search.placeholder}
              dir={search.dir}
              autoComplete="off"
              value={search.value}
              onChange={(event) => search.onChange(event.target.value)}
            />
          </InputGroup>
        </form>
      ) : null}
      {children ? (
        <Sheet open={open} onOpenChange={onOpenChange}>
          <SheetTrigger asChild>
            <Button type="button" variant="outline">
              <ListFilter />
              {t('filters.button')}
              {activeCount > 0 ? (
                <Badge variant="secondary" className="tabular-nums">
                  {activeCount.toLocaleString(locale)}
                </Badge>
              ) : null}
            </Button>
          </SheetTrigger>
          {/* The sheet opens from the end side; Radix `side` does not follow the direction. */}
          <SheetContent side={dir === 'rtl' ? 'left' : 'right'}>
            <form onSubmit={submit} className="contents">
              <SheetHeader>
                <SheetTitle>{t('filters.title')}</SheetTitle>
                <SheetDescription>{t('filters.description')}</SheetDescription>
              </SheetHeader>
              <FieldGroup className="overflow-y-auto px-4">{children}</FieldGroup>
              <SheetFooter>
                <Button type="submit">{t('filters.apply')}</Button>
                <Button type="button" variant="outline" onClick={reset}>
                  {t('filters.reset')}
                </Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      ) : null}
      {isFiltered ? (
        <Button type="button" variant="ghost" onClick={reset}>
          <RotateCcw className="rtl:rotate-180" />
          {t('filters.reset')}
        </Button>
      ) : null}
    </div>
  );
}
