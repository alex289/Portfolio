import { routing } from '@/i18n/routing';
import { auth } from '@/lib/auth';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { headers } from 'next/headers';
import { SignInButtons, UserInfo } from '@/components/guestbook/guestbook-auth';
import { GuestbookForm } from '@/components/guestbook/guestbook-form';
import { PageTitle } from '@/components/marks';
import { Mail, NotebookPen } from 'lucide-react';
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
    <section className="page-content site-width">
      <PageTitle>{t('title')}</PageTitle>
      <p className="mt-3 text-base text-muted-foreground">{t('description')}</p>
      <div className="mt-8 space-y-6 rounded-xl border border-primary/15 bg-secondary/60 p-5 sm:p-8">
        {process.env.POSTGRES_URL ? (
          <Suspense>
            <GuestbookAuthSection />
          </Suspense>
        ) : (
          <div className="flex flex-col items-center gap-4 text-center">
            <NotebookPen className="size-9 text-primary" />
            <p>{t('offline')}</p>
            <a className="text-link" href="mailto:me@alexanderkonietzko.com">
              <Mail className="size-4" />
              me@alexanderkonietzko.com
            </a>
          </div>
        )}
      </div>
      {process.env.POSTGRES_URL && (
        <>
          <h2 className="section-title mt-12 mb-7">{t('messages')}</h2>
          <Suspense fallback={<GuestbookMessagesSkeleton />}>
            <GuestbookMessagesFeed />
          </Suspense>
        </>
      )}
    </section>
  );
}
