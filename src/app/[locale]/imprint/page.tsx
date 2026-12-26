import { getTranslations } from 'next-intl/server';
import { PageHeader } from '@/components/page-header';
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
    <div className="max-w-3xl">
      <PageHeader title={t('title')} />
      <div className="legal rounded-xl border bg-card p-5 shadow-xs md:p-7">
        <h2 className="pt-0! text-base font-semibold">
          {t('responsible-title')}
        </h2>
        <address className="not-italic">
          {t('name')}
          <br />
          {t('address')}
          <br />
          <a href={`mailto:${t('email')}`}>{t('email')}</a>
        </address>
        <h2 className="text-base font-semibold">{t('disclaimer-title')}</h2>
        <p>{t('disclaimer')}</p>
        <h2 className="text-base font-semibold">{t('links-title')}</h2>
        <p>{t('links')}</p>
      </div>
    </div>
  );
}
