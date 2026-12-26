'use client';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('pages.not-found');

  return (
    <section className="flex flex-col items-center rounded-xl border bg-card px-6 py-24 text-center shadow-xs">
      <p className="font-mono text-sm text-brand">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">
        {t('title')}
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {t('description')}
      </p>
      <Button
        variant="outline"
        className="mt-6"
        nativeButton={false}
        render={<Link href="/" />}>
        <ArrowLeft />
        {t('back-home')}
      </Button>
    </section>
  );
}
