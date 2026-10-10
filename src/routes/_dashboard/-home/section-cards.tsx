import { TrendingDown, TrendingUp } from 'lucide-react';
import { Badge } from '@/shared/components/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card';
import { useFormat } from '@/shared/i18n/format';
import { useT } from '@/shared/i18n/use-t';

// Demo numbers. Replace with data from a page query.
const cards = [
  { key: 'revenue', value: 1250, currency: 'USD', trend: 0.125 },
  { key: 'customers', value: 1234, trend: -0.2 },
  { key: 'accounts', value: 45678, trend: 0.125 },
  { key: 'growth', percent: 0.045, trend: 0.045 },
] as const;

export function SectionCards() {
  const t = useT('home');
  const format = useFormat();
  return (
    <div className="grid grid-cols-1 gap-(--page-gap) *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {cards.map((card) => {
        const Icon = card.trend >= 0 ? TrendingUp : TrendingDown;
        const value =
          'currency' in card
            ? format.currency(card.value, card.currency)
            : 'percent' in card
              ? format.percent(card.percent)
              : format.number(card.value);
        return (
          <Card key={card.key} className="@container/card">
            <CardHeader>
              <CardDescription>{t(`cards.${card.key}.label`)}</CardDescription>
              {/* The value spans both columns so a long number never pushes the badge out of the card. */}
              <CardTitle className="col-span-2 text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {value}
              </CardTitle>
              <CardAction className="row-span-1">
                <Badge variant="outline">
                  <Icon />
                  {format.percent(card.trend)}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {t(`cards.${card.key}.title`)} <Icon className="size-4" />
              </div>
              <div className="text-muted-foreground">{t(`cards.${card.key}.note`)}</div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
