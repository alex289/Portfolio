import { CircleDot, Book, GitPullRequest, History, Star } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { type Stats } from '@/lib/github';

export default async function Stats({ stats }: { stats: Stats }) {
  const t = await getTranslations('pages.projects.stats');
  const metrics = [
    ['stars', stats.stars, Star],
    ['commits', stats.totalCommits, History],
    ['prs', stats.prs, GitPullRequest],
    ['issues', stats.issues, CircleDot],
    ['contributed', stats.contributions, Book],
  ] as const;
  return (
    <section
      className="mb-12 rounded-2xl border bg-card px-6 py-7"
      aria-label={t('title')}>
      <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
        {metrics.map(([key, value, Icon]) => (
          <div key={key}>
            <dt className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon className="size-4 shrink-0 text-primary" /> {t(key)}
            </dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {stats.topLanguages.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-5 text-sm">
          <h2 className="font-semibold">{t('top-languages')}</h2>
          {stats.topLanguages.map((lang) => (
            <span key={lang.name} className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: lang.color }}
              />
              {lang.name}
              <span className="text-muted-foreground">{lang.count}</span>
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
