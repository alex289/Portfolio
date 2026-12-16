'use client';

import { useTranslations } from 'next-intl';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { toast } from '@/components/ui/toast';

export const SECRETS = [
  'palette',
  'lights',
  'piano',
  'konami',
  'shell',
  'portrait',
  'console',
] as const;

export type SecretId = (typeof SECRETS)[number];

const STORAGE_KEY = 'secrets-found';

type SecretsContextValue = {
  found: ReadonlySet<SecretId>;
  total: number;
  unlock: (id: SecretId) => void;
};

const SecretsContext = createContext<SecretsContextValue | null>(null);

function readStored(): SecretId[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((id): id is SecretId => SECRETS.includes(id))
      : [];
  } catch {
    return [];
  }
}

function writeStored(ids: Iterable<SecretId>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // Storage can be unavailable (private mode); secrets just won't persist.
  }
}

export function SecretsProvider({ children }: { children: ReactNode }) {
  const t = useTranslations('secrets');
  const [found, setFound] = useState<ReadonlySet<SecretId>>(new Set());

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setFound(new Set(readStored()));
  }, []);

  const unlock = useCallback(
    (id: SecretId) => {
      const current = new Set(readStored());
      if (current.has(id)) return;

      current.add(id);
      writeStored(current);
      setFound(current);

      toast.add({
        type: 'success',
        title: t('found', { name: t(`names.${id}`) }),
        description:
          current.size === SECRETS.length
            ? t('all-found')
            : t('progress', { found: current.size, total: SECRETS.length }),
      });
    },
    [t],
  );

  const value = useMemo(
    () => ({ found, total: SECRETS.length, unlock }),
    [found, unlock],
  );

  return <SecretsContext value={value}>{children}</SecretsContext>;
}

export function useSecrets() {
  const context = useContext(SecretsContext);
  if (!context) {
    throw new Error('useSecrets must be used within SecretsProvider');
  }
  return context;
}

export function SecretsCounter() {
  const t = useTranslations('layout.footer');
  const { found, total } = useSecrets();

  return (
    <span className="font-mono text-xs text-muted-foreground tabular-nums">
      {t('secrets', { found: found.size, total })}
    </span>
  );
}
