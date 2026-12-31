import { getFormatter, getTranslations } from 'next-intl/server';
import type { Stats } from '@/lib/github';

export async function StatsStrip({ stats }: { stats: Stats }) {
  const [t, format] = await Promise.all([
    getTranslations('pages.projects.stats'),
    getFormatter(),
  ]);

  const items = [
    { label: t('stars'), value: stats.stars },
    { label: t('commits'), value: stats.totalCommits },
    { label: t('prs'), value: stats.prs },
    { label: t('contributed'), value: stats.contributions },
  ];

  const languageTotal = stats.topLanguages.reduce(
    (sum, lang) => sum + lang.count,
    0,
  );

  return (
    <>
      <dl className="grid grid-cols-2 gap-x-6 border-y sm:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse py-6">
            <dt className="font-mono text-xs text-muted-foreground uppercase">
              {item.label}
            </dt>
            <dd className="text-4xl font-medium tracking-tight tabular-nums">
              {format.number(item.value)}
            </dd>
          </div>
        ))}
      </dl>

      {languageTotal > 0 && (
        <section aria-label={t('top-languages')} className="pt-8">
          <div className="flex h-2 gap-0.5 overflow-hidden rounded">
            {stats.topLanguages.map((lang) => (
              <span
                key={lang.name}
                style={{ flex: lang.count, backgroundColor: lang.color }}
              />
            ))}
          </div>
          <ul className="mt-3.5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
            {stats.topLanguages.map((lang) => (
              <li key={lang.name}>
                {lang.name}{' '}
                {format.number(lang.count / languageTotal, {
                  style: 'percent',
                })}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
