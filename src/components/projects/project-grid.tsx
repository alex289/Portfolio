'use client';

import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { cn } from 'cn';
import type { Project } from '@/lib/github';
import { LanguageDot } from './language-dot';

const MAX_FILTERS = 4;

/** Filterable, searchable grid of project tiles for the projects page. */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const t = useTranslations('pages.projects');
  const [language, setLanguage] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const languageCounts = new Map<string, number>();
  for (const project of projects) {
    if (!project.language.name) continue;
    languageCounts.set(
      project.language.name,
      (languageCounts.get(project.language.name) ?? 0) + 1,
    );
  }
  const filters = [...languageCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_FILTERS)
    .map(([name]) => name);

  const needle = query.trim().toLowerCase();
  const visible = projects.filter(
    (project) =>
      (!language || project.language.name === language) &&
      (!needle ||
        project.name.toLowerCase().includes(needle) ||
        project.description.toLowerCase().includes(needle) ||
        project.topics.some((topic) => topic.includes(needle))),
  );

  return (
    <section className="pt-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label={t('filter')}
          className="flex flex-wrap gap-2">
          {[null, ...filters].map((name) => {
            const selected = language === name;
            return (
              <button
                key={name ?? 'all'}
                type="button"
                aria-pressed={selected}
                onClick={() => setLanguage(name)}
                className={cn(
                  'h-9 rounded-full border px-3.5 text-sm transition-colors',
                  selected
                    ? 'border-foreground bg-foreground font-medium text-background'
                    : 'bg-card text-secondary-foreground hover:border-primary/40',
                )}>
                {name ?? t('all')}
              </button>
            );
          })}
        </div>
        <label className="flex h-10 min-w-60 items-center gap-2 rounded-[10px] border bg-card px-3 text-muted-foreground focus-within:border-primary/50">
          <Search aria-hidden="true" className="size-4" strokeWidth={1.75} />
          <span className="sr-only">{t('search')}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search')}
            className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">
          {projects.length === 0 ? t('no-projects') : t('no-match')}
        </p>
      ) : (
        <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          {visible.map((project) => (
            <li
              key={project.name}
              className="group relative flex flex-col gap-2.5 rounded-2xl border bg-card p-6 transition-colors hover:border-primary/40">
              <div className="flex justify-between gap-3">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 text-lg font-medium wrap-anywhere group-hover:text-primary after:absolute after:inset-0 after:rounded-2xl">
                  {project.name}
                </a>
                {project.stargazerCount > 0 && (
                  <span className="font-mono text-[13px] text-muted-foreground">
                    ★ {project.stargazerCount}
                  </span>
                )}
              </div>
              {project.description && (
                <p className="text-[15px] text-muted-foreground">
                  {project.description}
                </p>
              )}
              <div className="mt-auto flex flex-wrap items-center gap-x-3.5 gap-y-1.5 pt-1 font-mono text-xs text-muted-foreground">
                <LanguageDot language={project.language} />
                {project.topics.slice(0, 3).map((topic) => (
                  <span key={topic}>#{topic}</span>
                ))}
                {project.homepage && (
                  <a
                    href={project.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 ml-auto text-primary hover:underline">
                    {t('website')} ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
