'use client';

import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('pages.error');

  return (
    <section className="flex flex-col items-center rounded-xl border bg-card px-6 py-24 text-center shadow-xs">
      <p className="font-mono text-sm text-brand">500</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">
        {t('title')}
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {t('description')}
      </p>
      <Button variant="outline" className="mt-6" onClick={reset}>
        {t('retry')}
      </Button>
    </section>
  );
}
