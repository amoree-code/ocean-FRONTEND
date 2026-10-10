import { Languages } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { localeCodes, locales } from '@/shared/i18n/locale-config';
import { useLocale } from '@/shared/i18n/use-locale';
import { useT } from '@/shared/i18n/use-t';

export function LocaleSwitcher() {
  const t = useT();
  const { setLocale } = useLocale();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t('language')}>
          <Languages />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {localeCodes.map((code) => (
          <DropdownMenuItem key={code} onSelect={() => setLocale(code)}>
            {locales[code].label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
