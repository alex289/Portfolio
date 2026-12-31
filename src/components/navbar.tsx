'use client';

import { Menu } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { cn } from 'cn';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { openCommandPalette } from './command-palette';
import { LightSwitch } from './light-switch';

const navLinks = [
  { href: '/projects', label: 'projects' },
  { href: '/about', label: 'about' },
  { href: '/guestbook', label: 'guestbook' },
] as const;

const controlClass =
  'flex h-8 items-center rounded-lg border bg-card px-2.5 font-mono text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none';

function Wordmark() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
      <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
      alexander konietzko
    </Link>
  );
}

function NavLinks({ inSheet = false }: { inSheet?: boolean }) {
  const t = useTranslations('layout.navigation');
  const pathname = usePathname();

  return navLinks.map((link) => {
    const active = pathname === link.href;
    const item = (
      <Link
        href={link.href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'transition-colors hover:text-foreground',
          active ? 'font-medium text-foreground' : 'text-muted-foreground',
        )}>
        {t(link.label)}
      </Link>
    );
    return inSheet ? (
      <SheetClose key={link.href} nativeButton={false} render={item} />
    ) : (
      <li key={link.href}>{item}</li>
    );
  });
}

function LanguageSwitch() {
  const t = useTranslations('layout.navigation');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const next = locale === 'en' ? 'de' : 'en';

  return (
    <button
      type="button"
      className={controlClass}
      aria-label={t('language')}
      data-umami-event="language-switcher-click"
      onClick={() => router.replace(pathname, { locale: next, scroll: false })}>
      {next.toUpperCase()}
    </button>
  );
}

export function Navbar() {
  const t = useTranslations('layout.navigation');

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6 md:px-8">
        <Wordmark />

        <ul className="hidden items-center gap-7 text-sm md:flex">
          <NavLinks />
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className={controlClass}
            aria-label={t('palette')}
            onClick={openCommandPalette}>
            ⌘K
          </button>
          <LanguageSwitch />
          <LightSwitch />

          <Sheet>
            <SheetTrigger
              className={cn(controlClass, 'px-2 md:hidden')}
              aria-label={t('menu')}>
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent className="px-6 py-4">
              <SheetTitle className="sr-only">{t('menu')}</SheetTitle>
              <SheetClose nativeButton={false} render={<Wordmark />} />
              <div className="mt-8 flex flex-col gap-5 text-lg">
                <NavLinks inSheet />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
