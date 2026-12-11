'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Search } from 'lucide-react';
import type { Project } from '@/lib/github';
import { Input } from '../ui/input';
import { ProjectCard } from './project-card';

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const t = useTranslations('pages.projects');
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const matches = projects.filter(({ name, description, topics, language }) =>
    [name, description, language.name, ...topics].some((value) =>
      value.toLowerCase().includes(term),
    ),
  );
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-5">
        <h2 className="section-title">{t('repos')}</h2>
        <label className="relative w-full sm:max-w-72">
          <Search className="absolute top-3 left-4 size-4.5 text-muted-foreground" />
          <Input
            className="h-10.5 rounded-lg bg-card pr-4 pl-11 shadow-none"
            type="search"
            aria-label={t('search')}
            placeholder={t('search')}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <div className="divide-y border-y">
        {matches.map((project) => (
          <ProjectCard key={project.name} project={project} />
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
