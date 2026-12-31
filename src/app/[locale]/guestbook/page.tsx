import { routing } from '@/i18n/routing';
import { auth } from '@/lib/auth';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { headers } from 'next/headers';
import { SignInButtons, UserInfo } from '@/components/guestbook/guestbook-auth';
import { GuestbookForm } from '@/components/guestbook/guestbook-form';
import {
  GuestbookMessagesFeed,
  GuestbookMessagesSkeleton,
} from '@/components/guestbook/guestbook-messages-feed';
import { Suspense } from 'react';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pages.guestbook');
  return { title: t('title') };
}

async function GuestbookAuthSection() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return session ? (
    <div className="space-y-4">
      <UserInfo user={session.user} />
      <GuestbookForm />
    </div>
  ) : (
    <SignInButtons />
  );
}

export default async function Guestbook() {
  const t = await getTranslations('pages.guestbook');

  return (
    <section className="animate-fade-up mx-auto max-w-3xl px-6 pt-12 pb-8 sm:pt-16">
      <header>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">
          {t('title')}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-[15px]">
          {t('description')}
        </p>
      </header>

      <div className="mt-8">
        <Suspense>
          <GuestbookAuthSection />
        </Suspense>
      </div>

      <div className="mt-10 border-t border-border/60 pt-2">
        <Suspense fallback={<GuestbookMessagesSkeleton />}>
          <GuestbookMessagesFeed />
        </Suspense>
      </div>
    </section>
  );
}
