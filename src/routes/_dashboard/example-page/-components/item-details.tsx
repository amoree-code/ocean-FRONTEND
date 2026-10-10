import { useSuspenseQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { useFormat } from '@/shared/i18n/format';
import { useT } from '@/shared/i18n/use-t';
import { itemDetailOptions } from '../-queries/item.queries';
import { defaultItemSearch } from '../-schemas/item-search.schema';

export function ItemDetails({ itemId }: { itemId: string }) {
  const t = useT(['items', 'common']);
  const format = useFormat();
  const { data: item } = useSuspenseQuery(itemDetailOptions(itemId));

  return (
    <div className="flex flex-col gap-(--page-gap)">
      <Button asChild variant="outline" size="sm" className="w-fit">
        <Link to="/example-page" search={defaultItemSearch}>
          {t('common:back')}
        </Link>
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>{item.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>{item.description}</p>
          <Badge variant={item.status === 'active' ? 'default' : 'secondary'}>
            {t(item.status === 'active' ? 'items:statusActive' : 'items:statusInactive')}
          </Badge>
          <p className="text-muted-foreground">{format.date(item.createdAt)}</p>
        </CardContent>
      </Card>
    </div>
  );
}
