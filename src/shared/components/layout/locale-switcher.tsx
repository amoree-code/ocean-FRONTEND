import { Languages } from 'lucide-react';
import { useLocale, useT } from '@/app/providers/locale-provider';
import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';

// Each language is shown in its own language, so it stays readable whatever the active one is.
const languages = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
];

export function LocaleSwitcher() {
  const t = useT();
  const { locale, setLocale } = useLocale();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t('common.language')}>
          <Languages />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languages.map(({ code, label }) => (
          <DropdownMenuItem
            key={code}
            data-active={locale.split('-')[0] === code}
            onSelect={() => setLocale(code)}
          >
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
