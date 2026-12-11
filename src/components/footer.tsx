import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { CurrentYear } from './current-year';
import { Piano } from './piano';
import { SecretsCounter } from './secrets/secrets-provider';

const footerLinks = [
  { href: '/privacy', label: 'privacy' },
  { href: '/imprint', label: 'imprint' },
] as const;

export async function Footer() {
  const t = await getTranslations('layout.footer');

  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-6 py-8 text-sm text-muted-foreground md:px-8">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <span>
            &copy;{' '}
            <Suspense fallback="-">
              <CurrentYear />
            </Suspense>{' '}
            Alexander Konietzko
          </span>
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              className="transition-colors hover:text-foreground"
              href={link.href}>
              {t(link.label)}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-5">
          <Piano />
          <SecretsCounter />
        </div>
      </div>
    </footer>
  );
}
