import { getFormatter, getTranslations } from 'next-intl/server';
import { type Stats } from '@/lib/github';

export async function StatStrip({ stats }: { stats: Stats }) {
  const [t, format] = await Promise.all([
    getTranslations('pages.projects.stats'),
    getFormatter(),
  ]);
  const items = [
    { label: t('stars'), value: stats.stars },
    { label: t('commits'), value: stats.totalCommits },
    { label: t('prs'), value: stats.prs },
    { label: t('issues'), value: stats.issues },
    { label: t('contributed'), value: stats.contributions },
  ];

  return (
    <dl
      aria-label={t('title')}
      className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border shadow-xs @3xl:grid-cols-5">
      {items.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-col bg-card px-4 py-3.5 first:col-span-2 @3xl:px-5 @3xl:first:col-span-1">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="mt-1 text-2xl leading-tight font-medium tracking-[-0.02em] tabular-nums">
            {format.number(value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export async function TopLanguages({
  languages,
}: {
  languages: Stats['topLanguages'];
}) {
  const t = await getTranslations('pages.projects.stats');
  const max = Math.max(...languages.map(({ count }) => count));

  return (
    <section className="rounded-xl border bg-card p-5 shadow-xs">
      <h2 className="text-sm font-medium">{t('top-languages')}</h2>
      <p className="mt-0.5 text-xs text-muted-foreground">
        {t('languages-unit')}
      </p>
      <ul className="mt-4 space-y-3.5">
        {languages.map(({ name, count }) => (
          <li key={name} className="text-sm">
            <div className="flex justify-between">
              {name}
              <span className="text-muted-foreground tabular-nums">
                {count}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${(count / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
