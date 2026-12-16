import { getTranslations } from 'next-intl/server';
import type { Stats as StatsData } from '@/lib/github';

export default async function Stats({ stats }: { stats: StatsData }) {
  const t = await getTranslations('pages.projects.stats');

  const metrics = [
    { label: t('stars'), value: stats.stars },
    { label: t('commits'), value: stats.totalCommits },
    { label: t('prs'), value: stats.prs },
    { label: t('issues'), value: stats.issues },
    { label: t('contributed'), value: stats.contributions },
  ];

  const totalLangRepos = stats.topLanguages.reduce(
    (sum, lang) => sum + lang.count,
    0,
  );

  return (
    <div className="overflow-hidden rounded-xl border border-border/80 bg-card/50">
      <div className="grid grid-cols-2 gap-px bg-border/60 sm:grid-cols-5">
        {metrics.map((metric, idx) => (
          <div
            key={metric.label}
            className={
              idx === metrics.length - 1
                ? 'col-span-2 bg-background px-4 py-4 sm:col-span-1'
                : 'bg-background px-4 py-4'
            }>
            <p className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              {metric.label}
            </p>
            <p className="mt-1.5 text-xl font-semibold tracking-tight text-foreground tabular-nums">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {stats.topLanguages.length > 0 && totalLangRepos > 0 && (
        <div className="border-t border-border/60 bg-background px-4 py-4">
          <p className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
            {t('top-languages')}
          </p>

          <div
            aria-hidden="true"
            className="mt-2.5 flex h-1.5 w-full gap-0.5 overflow-hidden rounded-full bg-muted">
            {stats.topLanguages.map((lang) => (
              <div
                key={lang.name}
                style={{
                  width: `${(lang.count / totalLangRepos) * 100}%`,
                  backgroundColor: lang.color || 'var(--primary)',
                }}
                className="h-full first:rounded-l-full last:rounded-r-full"
              />
            ))}
          </div>

          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            {stats.topLanguages.map((lang) => (
              <li
                key={lang.name}
                className="inline-flex items-center gap-1.5 text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: lang.color || 'var(--primary)' }}
                />
                <span className="text-foreground/90">{lang.name}</span>
                <span className="font-mono text-[11px] tabular-nums">
                  {lang.count}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
