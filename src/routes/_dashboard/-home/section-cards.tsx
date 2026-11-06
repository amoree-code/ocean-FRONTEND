import { TrendingDown, TrendingUp } from 'lucide-react';
import { useLocale } from '@/app/providers/locale-provider';
import { Badge } from '@/shared/components/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card';

const percent = {
  style: 'percent',
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
} as const;

// Demo numbers. Replace with data from a page query.
const cards = [
  {
    key: 'revenue',
    label: 'Total Revenue',
    title: 'Trending up this month',
    note: 'Visitors for the last 6 months',
    value: 1250,
    currency: 'USD',
    trend: 0.125,
  },
  {
    key: 'customers',
    label: 'New Customers',
    title: 'Down 20% this period',
    note: 'Acquisition needs attention',
    value: 1234,
    trend: -0.2,
  },
  {
    key: 'accounts',
    label: 'Active Accounts',
    title: 'Strong user retention',
    note: 'Engagement exceeds targets',
    value: 45678,
    trend: 0.125,
  },
  {
    key: 'growth',
    label: 'Growth Rate',
    title: 'Steady performance increase',
    note: 'Meets growth projections',
    percent: 0.045,
    trend: 0.045,
  },
] as const;

export function SectionCards() {
  const { locale } = useLocale();
  return (
    <div className="grid grid-cols-1 gap-(--page-gap) *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {cards.map((card) => {
        const Icon = card.trend >= 0 ? TrendingUp : TrendingDown;
        const value =
          'currency' in card
            ? card.value.toLocaleString(locale, {
                style: 'currency',
                currency: card.currency,
              })
            : 'percent' in card
              ? card.percent.toLocaleString(locale, percent)
              : card.value.toLocaleString(locale);
        return (
          <Card key={card.key} className="@container/card">
            <CardHeader>
              <CardDescription>{card.label}</CardDescription>
              {/* The value spans both columns so a long number never pushes the badge out of the card. */}
              <CardTitle className="col-span-2 text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {value}
              </CardTitle>
              <CardAction className="row-span-1">
                <Badge variant="outline">
                  <Icon />
                  {card.trend.toLocaleString(locale, percent)}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {card.title} <Icon className="size-4" />
              </div>
              <div className="text-muted-foreground">{card.note}</div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
