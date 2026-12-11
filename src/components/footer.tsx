import { Suspense } from 'react';
import { getTranslations } from 'next-intl/server';
import SocialIcons from './social-icons';
import { Link } from '@/i18n/navigation';
import { CurrentYear } from './current-year';
import { PianoTrigger } from './piano-trigger';

const legalLinks = [
  { href: '/privacy', label: 'privacy' },
  { href: '/imprint', label: 'imprint' },
] as const;

export async function Footer() {
  const t = await getTranslations('layout.footer');

  return (
    <footer className="mt-20">
      <div className="mx-auto max-w-3xl px-6">
        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-border/60 py-8 text-xs text-muted-foreground sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
            <p className="tabular-nums">
              &copy;{' '}
              <Suspense fallback="—">
                <CurrentYear />
              </Suspense>{' '}
              Alexander Konietzko
            </p>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <ul className="flex items-center gap-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-foreground">
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-1.5">
            <SocialIcons />
            <span
              aria-hidden="true"
              className="mx-0.5 h-3.5 w-px bg-border/70"
            />
            <PianoTrigger />
          </div>
        </div>
      </div>
    </footer>
  );
}
