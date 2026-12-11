import { getLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import GermanPrivacy from '@/components/privacy/german';
import EnglishPrivacy from '@/components/privacy/english';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pages.privacy');
  return { title: t('title') };
}

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = await getTranslations('pages.privacy');

  return (
    <section className="animate-fade-up mx-auto max-w-3xl px-6 pt-12 pb-8 sm:pt-16">
      <header>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">
          {t('title')}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {t('intro')}
        </p>

        <a
          href="https://datenschutz-generator.de/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground underline decoration-primary/40 decoration-dotted underline-offset-4 transition-colors hover:text-primary">
          <span>{t('source')}</span>
          <ArrowUpRight className="size-3 shrink-0" />
        </a>
      </header>

      <div className="mt-8 space-y-4 border-t border-border/60 pt-8 text-sm leading-relaxed text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:decoration-primary/45 [&_a]:underline-offset-4 hover:[&_a]:text-primary [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-foreground [&_h3]:mt-5 [&_h3]:text-sm [&_h3]:font-medium [&_h3]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {locale === 'de' ? <GermanPrivacy /> : null}
        {locale === 'en' ? <EnglishPrivacy /> : null}
      </div>
    </section>
  );
}
