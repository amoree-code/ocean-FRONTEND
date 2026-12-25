import { useRouter } from '@tanstack/react-router';
import { TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { useLocale } from '@/provider/locale-provider';

export function ErrorView() {
  const router = useRouter();
  const { t } = useLocale();
  return (
    <Empty role="alert">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <TriangleAlert />
        </EmptyMedia>
        <EmptyTitle>{t('errors.page_failed')}</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={() => router.invalidate()}>{t('errors.try_again')}</Button>
      </EmptyContent>
    </Empty>
  );
}
