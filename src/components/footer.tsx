import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import SocialIcons from './social-icons';
import { Link } from '@/i18n/navigation';
import { CurrentYear } from './current-year';

export async function Footer() {
  const t = await getTranslations('layout.footer');
  return (
    <footer className="site-width flex flex-col items-center gap-4 border-t py-8 text-sm text-muted-foreground md:flex-row md:gap-7">
      <p className="md:mr-auto">
        &copy;{' '}
        <Suspense>
          <CurrentYear />
        </Suspense>{' '}
        Alexander Konietzko
      </p>
      <div className="flex gap-5">
        <Link className="hover:text-primary" href="/privacy">
          {t('privacy')}
        </Link>
        <Link className="hover:text-primary" href="/imprint">
          {t('imprint')}
        </Link>
      </div>
      <SocialIcons />
    </footer>
  );
}
