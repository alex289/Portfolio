import { getLocale, getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/page-header';
import type { Metadata } from 'next';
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
    <div className="max-w-3xl">
      <PageHeader title={t('title')} description={t('intro')} />
      <div className="legal rounded-xl border bg-card p-5 shadow-xs md:p-7">
        {locale === 'de' ? <GermanPrivacy /> : null}
        {locale === 'en' ? <EnglishPrivacy /> : null}
        <p className="border-t pt-4 text-xs">
          <a
            href="https://datenschutz-generator.de/"
            target="_blank"
            rel="noopener noreferrer">
            {t('source')}
          </a>
        </p>
      </div>
    </div>
  );
}
