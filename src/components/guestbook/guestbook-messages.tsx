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
    <div className="flex flex-col">
      {messages.map((msg) => (
        <div key={msg.id} className="flex gap-3 border-t py-5">
          <Blobatar
            name={msg.createdBy}
            animate="hover"
            className="size-10 shrink-0"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 wrap-anywhere">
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
            <p className="mt-2 leading-relaxed wrap-anywhere whitespace-pre-wrap text-muted-foreground">
              {msg.body}
            </p>
          </div>
          {msg.isOwn ? (
            <Button
              variant="destructive"
              aria-label={t('delete')}
              size="sm"
              onClick={async () => await deleteMessage(msg.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      ))}
    </div>
  );
}
