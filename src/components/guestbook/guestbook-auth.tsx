'use client';

import { useTranslations } from 'next-intl';
import { authClient, User } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Blobatar } from '@blobatar/react';
import GitHubIcon from '../icons/github';
import GoogleIcon from '../icons/google';
import { NotebookPen, LogOut } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { Badge } from '../ui/badge';
import { useEffect, useState } from 'react';
import 'blobatar/motion.css';

export function SignInButtons() {
  const t = useTranslations('pages.guestbook.auth');
  const [lastMethod, setLastMethod] = useState<string | null>(null);

  // Hydration error fix
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setLastMethod(authClient.getLastUsedLoginMethod());
  }, []);

  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <NotebookPen className="size-9 text-primary" />
      <p className="text-muted-foreground">{t('sign-in-prompt')}</p>
      <div className="flex w-full flex-wrap justify-center gap-3">
        <Button
          className="h-auto min-h-11 flex-wrap rounded-lg px-5 py-2"
          variant={lastMethod === 'github' ? 'default' : 'outline'}
          onClick={async () =>
            await authClient.signIn.social({
              provider: 'github',
              callbackURL: '/guestbook',
            })
          }>
          <GitHubIcon className="mr-2" />
          {t('sign-in-github')}
          {lastMethod === 'github' && (
            <Badge className="ml-2" variant="secondary">
              {t('last')}
            </Badge>
          )}
        </Button>
        <Button
          className="h-auto min-h-11 flex-wrap rounded-lg px-5 py-2"
          variant={lastMethod === 'google' ? 'default' : 'outline'}
          onClick={async () =>
            await authClient.signIn.social({
              provider: 'google',
              callbackURL: '/guestbook',
            })
          }>
          <GoogleIcon className="mr-2" />
          {t('sign-in-google')}
          {lastMethod === 'google' && (
            <Badge className="ml-2" variant="secondary">
              {t('last')}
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
    <div className="flex flex-wrap items-center justify-between gap-2 wrap-anywhere">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Blobatar
          name={user.name}
          animate="always"
          className="size-10 shrink-0"
        />
        <span>
          {t('signed-in-as')}{' '}
          <strong className="text-foreground">{user.name}</strong>
        </span>
      </div>
      <Button variant="ghost" size="sm" onClick={async () => await logOut()}>
        <LogOut className="mr-2" />
        {t('sign-out')}
      </Button>
    </div>
  );
}
