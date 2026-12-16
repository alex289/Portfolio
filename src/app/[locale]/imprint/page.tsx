import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pages.imprint');
  return { title: t('title') };
}

export default async function ImprintPage() {
  const t = await getTranslations('pages.imprint');

  return (
    <section className="animate-fade-up mx-auto max-w-3xl px-6 pt-12 pb-8 sm:pt-16">
      <header>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">
          {t('title')}
        </h1>
      </header>

      <div className="mt-8 divide-y divide-border/60 border-t border-border/60">
        <div className="py-6">
          <h2 className="font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
            {t('responsible-title')}
          </h2>
          <div className="mt-3 space-y-1 text-sm leading-relaxed text-foreground/90">
            <p className="font-medium">{t('name')}</p>
            <p className="text-muted-foreground">{t('address')}</p>
            <p>
              <a
                href={`mailto:${t('email')}`}
                className="font-mono text-xs text-foreground underline decoration-primary/45 decoration-dotted underline-offset-4 transition-colors hover:text-primary hover:decoration-primary">
                {t('email')}
              </a>
            </p>
          </div>
        </div>

        <div className="py-6">
          <h2 className="font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
            {t('disclaimer-title')}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {t('disclaimer')}
          </p>
        </div>

        <div className="py-6">
          <h2 className="font-mono text-[11px] tracking-wider text-muted-foreground/80 uppercase">
            {t('links-title')}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {t('links')}
          </p>
        </div>
      </div>
    </section>
  );
}
