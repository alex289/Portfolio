import { routing } from '@/i18n/routing';
import { auth } from '@/lib/auth';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { headers } from 'next/headers';
import { SignInButtons, UserInfo } from '@/components/guestbook/guestbook-auth';
import { GuestbookForm } from '@/components/guestbook/guestbook-form';
import { PageHeader } from '@/components/page-header';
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
    <div className="flex flex-col gap-3 rounded-2xl border bg-card p-5">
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
    <div className="mx-auto max-w-2xl px-6 md:px-8">
      <PageHeader eyebrow="~/guestbook" title={t('title')}>
        {t('description')}
      </PageHeader>

      <Suspense>
        <GuestbookAuthSection />
      </Suspense>

      <section aria-label={t('title')} className="pt-14">
        <Suspense fallback={<GuestbookMessagesSkeleton />}>
          <GuestbookMessagesFeed />
        </Suspense>
      </section>
    </div>
  );
}
