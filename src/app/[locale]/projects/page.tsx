import { PageHeader } from '@/components/page-header';
import { ProjectGrid } from '@/components/projects/project-grid';
import { StatsStrip } from '@/components/projects/stats-strip';
import { routing } from '@/i18n/routing';
import { getProjects, getStats } from '@/lib/github';
import { Metadata } from 'next';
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
    getProjects(12),
    getTranslations('pages.projects'),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-6 md:px-8">
      <PageHeader eyebrow="~/projects" title={t('title')}>
        {t('description')}
      </PageHeader>

      {stats ? <StatsStrip stats={stats} /> : null}

      <ProjectGrid projects={projects} />

      <a
        href="https://github.com/alex289?tab=repositories"
        target="_blank"
        rel="noreferrer noopener"
        className="mt-8 inline-flex text-[15px] text-primary hover:underline">
        {t('all-repos')} →
      </a>
    </div>
  );
}
