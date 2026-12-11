'use client';

import { NotFoundShell } from '@/components/not-found-shell';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('pages.not-found');

  return (
    <section className="mx-auto flex max-w-5xl flex-wrap items-start gap-14 px-6 pt-20 sm:pt-24 md:px-8">
      <div className="min-w-0 flex-[1_1_300px]">
        <p className="mb-4 font-mono text-[13px] text-muted-foreground">
          {t('eyebrow')}
        </p>
        <h1 className="text-4xl leading-[1.08] font-semibold tracking-[-0.035em] sm:text-5xl">
          {t('title')}
        </h1>
        <p className="mt-5 text-lg text-secondary-foreground/85">
          {t.rich('description', {
            code: (chunks) => (
              <code className="rounded-md bg-accent px-1.5 py-0.5 font-mono text-[15px] text-accent-foreground">
                {chunks}
              </code>
            ),
          })}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-[10px] bg-foreground px-4.5 text-[15px] font-medium text-background transition-opacity hover:opacity-85">
          ← {t('back-home')}
        </Link>
      </div>
      <div className="min-w-0 flex-[1.3_1_480px]">
        <NotFoundShell />
      </div>
    </section>
  );
}
