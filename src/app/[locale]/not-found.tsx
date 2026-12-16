'use client';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('pages.not-found');

  return (
    <section className="animate-fade-up mx-auto flex max-w-3xl flex-col items-start justify-center px-6 py-28 sm:py-36">
      <p className="font-mono text-xs tracking-wider text-primary">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-foreground">
        {t('title')}
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {t('description')}
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-6"
        nativeButton={false}
        render={<Link href="/" />}>
        <ArrowLeft className="size-3.5" />
        <span>{t('back-home')}</span>
      </Button>
    </section>
  );
}
