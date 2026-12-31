'use client';

import { Blobatar } from '@blobatar/react';
import { useFormatter, useTranslations } from 'next-intl';
import { Button } from '../ui/button';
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
    <ol className="border-t">
      {messages.map((msg) => (
        <li
          key={msg.id}
          className="grid grid-cols-[40px_minmax(0,1fr)_auto] gap-3.5 border-b py-5">
          <Blobatar
            name={msg.createdBy}
            animate="hover"
            className="size-10 shrink-0"
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-medium">{msg.createdBy}</span>
              <time
                dateTime={new Date(msg.createdAt).toISOString()}
                className="font-mono text-xs text-muted-foreground">
                {format.dateTime(msg.createdAt, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: 'numeric',
                })}
              </time>
            </div>
            <p className="mt-1 wrap-break-word text-secondary-foreground/90">
              {msg.body}
            </p>
          </div>
          {msg.isOwn ? (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={t('delete')}
              className="text-muted-foreground hover:text-destructive"
              onClick={async () => await deleteMessage(msg.id)}>
              <Trash2 />
            </Button>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
