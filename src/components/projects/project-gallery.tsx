'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Search, X } from 'lucide-react';
import type { Project } from '@/lib/github';
import { Input } from '../ui/input';
import { ProjectCard } from './project-card';

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const t = useTranslations('pages.projects');
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const matches = projects.filter(({ name, description, topics, language }) =>
    term.startsWith('#')
      ? topics.some((topic) => '#' + topic.toLowerCase() === term)
      : [name, description, language.name, ...topics].some((value) =>
          value.toLowerCase().includes(term),
        ),
  );
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-5">
        <h2 className="section-title flex items-baseline gap-2">
          {t('repos')}
          <span
            role="status"
            className="font-mono text-sm font-normal text-muted-foreground">
            {matches.length}
          </span>
        </h2>
        <div className="relative w-full sm:max-w-72">
          <Search className="absolute top-3 left-4 size-4.5 text-muted-foreground" />
          <Input
            ref={search}
            className="h-10.5 rounded-lg bg-card pr-10 pl-11 shadow-none [&::-webkit-search-cancel-button]:hidden"
            type="search"
            aria-label={t('search')}
            placeholder={t('search')}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button
              type="button"
              aria-label={t('clear')}
              className="absolute top-0 right-0 grid size-10 place-items-center text-muted-foreground hover:text-foreground"
              onClick={() => {
                setQuery('');
                search.current?.focus();
              }}>
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>
      <div className="divide-y border-y">
        {matches.map((project) => (
          <ProjectCard
            key={project.name}
            project={project}
            onTopic={(topic) => {
              setQuery('#' + topic);
              search.current?.focus({ preventScroll: true });
              search.current?.scrollIntoView({ block: 'center' });
            }}
          />
        ))}
      </div>
      {!matches.length && (
        <p role="status" className="my-12 text-center text-muted-foreground">
          {t('no-projects')}
        </p>
      )}
    </>
  );
}
