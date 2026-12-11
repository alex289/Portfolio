'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { Menu } from 'lucide-react';
import { ModeToggle } from './mode-toggle';
import { LanguageToggle } from './lang-toggle';
import { Monogram } from './marks';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet';
import { Button } from './ui/button';

const navLinks = [
  { href: '/', label: 'home' },
  { href: '/projects', label: 'projects' },
  { href: '/about', label: 'about' },
  { href: '/guestbook', label: 'guestbook' },
] as const;

function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const t = useTranslations('layout.navigation');
  const pathname = usePathname();
  return (
    <ul
      className={
        mobile
          ? 'flex flex-col gap-6 text-2xl'
          : 'hidden items-center gap-7 text-[15px] md:flex'
      }>
      {navLinks.map(({ href, label }) => {
        const active = pathname === href;
        const link = (
          <Link
            href={href}
            aria-current={active ? 'page' : undefined}
            className="inline-block py-2 font-medium tracking-tight text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-primary">
            {t(label)}
          </Link>
        );
        return (
          <li key={href}>
            {mobile ? <SheetClose nativeButton={false} render={link} /> : link}
          </li>
        );
      })}
    </ul>
  );
}

export function Navbar() {
  const t = useTranslations('layout.navigation');
  return (
    <header className="bg-background">
      <nav
        className="site-width flex h-18 items-center gap-9 sm:h-22"
        aria-label={t('menu')}>
        <Link
          href="/"
          aria-label={`Alexander Konietzko – ${t('home')}`}
          className="w-fit">
          <Monogram />
        </Link>
        <NavLinks />
        <div className="ml-auto flex items-center">
          <LanguageToggle />
          <span className="mx-1.5 h-4 w-px bg-border" />
          <ModeToggle />
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  className="ml-1 md:hidden"
                  size="icon"
                  variant="ghost"
                  aria-label={t('menu')}
                  data-umami-event="mobile-menu-click">
                  <Menu className="size-5" />
                </Button>
              }
            />
            <SheetContent className="p-6">
              <SheetTitle>
                <span className="sr-only">{t('menu')}</span>
                <Monogram />
              </SheetTitle>
              <nav className="mt-8">
                <NavLinks mobile />
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
