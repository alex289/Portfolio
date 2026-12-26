import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { CurrentYear } from './current-year';

const navLinks = [
  { href: '/privacy', label: 'privacy' },
  { href: '/imprint', label: 'imprint' },
] as const;

export async function Footer() {
  const t = await getTranslations('layout.footer');
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-5 text-xs text-muted-foreground md:px-8">
      <p>
        &copy;{' '}
        <Suspense fallback="-">
          <CurrentYear />
        </Suspense>{' '}
        Alexander Konietzko. {t('rights')}
      </p>
      <ul className="flex gap-4">
        {navLinks.map((link) => (
          <li key={link.label}>
            <Link
              className="transition-colors hover:text-foreground"
              href={link.href}>
              {t(link.label)}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
