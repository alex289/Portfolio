'use client';

import { Blobatar } from '@blobatar/react';
import { useFormatter, useTranslations } from 'next-intl';
import { Trash2 } from 'lucide-react';
import { deleteMessage } from '@/app/[locale]/guestbook/actions';
import 'blobatar/motion.css';

type Message = {
  id: string;
  createdBy: string;
  body: string;
  createdAt: Date;
  isOwn?: boolean;
};

export function GuestbookMessages({ messages }: { messages: Message[] }) {
  const format = useFormatter();
  const t = useTranslations('pages.guestbook');

  return (
    <div className="divide-y divide-border/60">
      {messages.map((msg) => (
        <div key={msg.id} className="group flex items-start gap-3.5 py-4">
          <Blobatar
            name={msg.createdBy}
            animate="hover"
            className="mt-0.5 size-9 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="text-sm font-medium text-foreground">
                {msg.createdBy}
              </span>
              <time
                dateTime={new Date(msg.createdAt).toISOString()}
                className="font-mono text-[11px] text-muted-foreground/80 tabular-nums">
                {format.dateTime(msg.createdAt, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: 'numeric',
                })}
              </time>
            </div>
            <p className="mt-1 text-sm leading-relaxed wrap-break-word text-muted-foreground">
              {msg.body}
            </p>
          </div>
          {msg.isOwn ? (
            <button
              type="button"
              aria-label={t('delete-aria')}
              onClick={async () => await deleteMessage(msg.id)}
              className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground/60 transition-colors hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="size-3.5" />
            </button>
          ) : null}
        </div>
      ))}
    </div>
  );
}
