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
    <ul className="divide-y">
      {messages.map((msg) => (
        <li key={msg.id} className="flex gap-3 px-5 py-4">
          <Blobatar
            name={msg.createdBy}
            animate="hover"
            className="size-10 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-medium">{msg.createdBy}</span>
              <span className="text-xs text-muted-foreground">
                {format.dateTime(msg.createdAt, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: 'numeric',
                })}
              </span>
            </div>
            <p className="mt-0.5 text-sm wrap-break-word text-muted-foreground">
              {msg.body}
            </p>
          </div>
          {msg.isOwn ? (
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground hover:text-destructive"
              aria-label={t('delete')}
              onClick={async () => await deleteMessage(msg.id)}>
              <Trash2 />
            </Button>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
