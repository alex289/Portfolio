import { ProjectCard } from '@/components/projects/project-card';
import Stats from '@/components/projects/stats';
import { routing } from '@/i18n/routing';
import { getProjects, getStats } from '@/lib/github';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pages.projects');
  return { title: t('title') };
}

export default async function Projects() {
  const [stats, projects, t] = await Promise.all([
    getStats(),
    getProjects(),
    getTranslations('pages.projects'),
  ]);

  return (
    <section className="animate-fade-up mx-auto max-w-3xl px-6 pt-12 pb-8 sm:pt-16">
      <header>
        <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground">
          {t('title')}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-[15px]">
          {t('description')}
        </p>
      </header>

      {stats ? (
        <div className="mt-8">
          <Stats stats={stats} />
        </div>
      ) : null}

      {projects.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border/80 bg-border/80 sm:grid-cols-2">
          {projects.map((project, idx) => {
            const isOddLast =
              projects.length % 2 === 1 && idx === projects.length - 1;
            return (
              <div
                key={project.name}
                className={isOddLast ? 'sm:col-span-2' : undefined}>
                <ProjectCard project={project} variant="card" />
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-12 text-sm text-muted-foreground">
          {t('no-projects')}
        </p>
      )}

      <div className="mt-8">
        <a
          href="https://github.com/alex289?tab=repositories"
          target="_blank"
          rel="noreferrer noopener"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
          <span>{t('all-repos')}</span>
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
