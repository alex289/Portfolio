'use client';

import { useTranslations } from 'next-intl';
import { authClient, type User } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Blobatar } from '@blobatar/react';
import GitHubIcon from '../icons/github';
import GoogleIcon from '../icons/google';
import { LogOut } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { Badge } from '../ui/badge';
import { useEffect, useState } from 'react';
import 'blobatar/motion.css';

export function SignInButtons() {
  const t = useTranslations('pages.guestbook.auth');
  const [lastMethod, setLastMethod] = useState<string | null>(null);

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setLastMethod(authClient.getLastUsedLoginMethod());
  }, []);

  return (
    <div className="rounded-xl border border-border/80 bg-card/50 p-6">
      <p className="text-sm text-muted-foreground">{t('sign-in-prompt')}</p>
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <Button
          variant={lastMethod === 'github' ? 'default' : 'outline'}
          onClick={async () =>
            await authClient.signIn.social({
              provider: 'github',
              callbackURL: '/guestbook',
            })
          }>
          <GitHubIcon className="size-4" />
          <span>{t('sign-in-github')}</span>
          {lastMethod === 'github' && (
            <Badge className="ml-1" variant="secondary">
              {t('last-used')}
            </Badge>
          )}
        </Button>
        <Button
          variant={lastMethod === 'google' ? 'default' : 'outline'}
          onClick={async () =>
            await authClient.signIn.social({
              provider: 'google',
              callbackURL: '/guestbook',
            })
          }>
          <GoogleIcon className="size-4" />
          <span>{t('sign-in-google')}</span>
          {lastMethod === 'google' && (
            <Badge className="ml-1" variant="secondary">
              {t('last-used')}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
}

export function UserInfo({ user }: { user: User }) {
  const t = useTranslations('pages.guestbook.auth');
  const router = useRouter();

  async function logOut() {
    await authClient.signOut();
    router.refresh();
  }

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
        <Blobatar
          name={user.name}
          animate="always"
          className="size-8 shrink-0"
        />
        <span>
          {t('signed-in-as')}{' '}
          <strong className="font-medium text-foreground">{user.name}</strong>
        </span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        className="text-muted-foreground hover:text-foreground"
        onClick={async () => await logOut()}>
        <LogOut className="size-3.5" />
        <span>{t('sign-out')}</span>
      </Button>
    </div>
  );
}
