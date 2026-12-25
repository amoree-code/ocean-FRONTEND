import { Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLocale } from '@/provider/locale-provider';
import { LANGS } from '@/shared/helpers/languages';

/**
 * The language menu. The button names the current language in that language, so someone who
 * cannot read the page still finds their own.
 */
export function LocaleSwitcher() {
  const { lang, setLang, t } = useLocale();
  const current = LANGS.find(({ value }) => value === lang) ?? LANGS[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" aria-label={t('language.label')}>
          <Languages />
          <bdi dir={current.dir}>{current.label}</bdi>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{t('language.label')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={lang}
          onValueChange={(value) => {
            const next = LANGS.find((entry) => entry.value === value);
            if (next) setLang(next.value);
          }}
        >
          {LANGS.map(({ value, label, dir }) => (
            <DropdownMenuRadioItem key={value} value={value}>
              <bdi dir={dir}>{label}</bdi>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
