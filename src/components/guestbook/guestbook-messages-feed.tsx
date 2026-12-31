import { getMessages } from '@/app/[locale]/guestbook/actions';
import { getTranslations } from 'next-intl/server';
import { GuestbookMessages } from './guestbook-messages';
import { Skeleton } from '@/components/ui/skeleton';

export async function GuestbookMessagesFeed() {
  const [messages, t] = await Promise.all([
    getMessages(),
    getTranslations('pages.guestbook'),
  ]);

  if (messages.length === 0) {
    return (
      <p className="py-10 text-sm text-muted-foreground">{t('no-messages')}</p>
    );
  }

  return <GuestbookMessages messages={messages} />;
}

export function GuestbookMessagesSkeleton() {
  return (
    <div className="divide-y divide-border/60">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex items-start gap-3.5 py-4">
          <Skeleton className="mt-0.5 size-9 shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-baseline gap-2.5">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
