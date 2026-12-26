import { routing } from '@/i18n/routing';
import { auth } from '@/lib/auth';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { headers } from 'next/headers';
import { SignInButtons, UserInfo } from '@/components/guestbook/guestbook-auth';
import { GuestbookForm } from '@/components/guestbook/guestbook-form';
import { PageHeader } from '@/components/page-header';
import { Skeleton } from '@/components/ui/skeleton';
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
    <>
      <UserInfo user={session.user} />
      <GuestbookForm />
    </>
  ) : (
    <SignInButtons />
  );
}

export default async function Guestbook() {
  const t = await getTranslations('pages.guestbook');

  return (
    <>
      <PageHeader title={t('title')} description={t('description')} />

      <div className="grid items-start gap-4 @3xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="rounded-xl border bg-card p-5 shadow-xs @3xl:order-last">
          <Suspense fallback={<Skeleton className="h-28" />}>
            <GuestbookAuthSection />
          </Suspense>
        </div>

        <section className="rounded-xl border bg-card shadow-xs">
          <Suspense fallback={<GuestbookMessagesSkeleton />}>
            <GuestbookMessagesFeed />
          </Suspense>
        </section>
      </div>
    </>
  );
}
