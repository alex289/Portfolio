import { ProjectGallery } from '@/components/projects/project-gallery';
import Stats from '@/components/projects/stats';
import { PageTitle } from '@/components/marks';
import { routing } from '@/i18n/routing';
import { getProjects, getStats } from '@/lib/github';
import { ArrowUpRight } from 'lucide-react';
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
    getProjects(),
    getTranslations('pages.projects'),
  ]);

  return (
    <section className="site-width page-content">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
        <div>
          <PageTitle>{t('title')}</PageTitle>
          <p className="mt-3 text-base text-muted-foreground">
            {t('description')}
          </p>
        </div>
        <a
          className="text-link"
          href="https://github.com/alex289?tab=repositories"
          target="_blank"
          rel="noreferrer noopener">
          {t('all-repos')}
          <ArrowUpRight className="size-4.5" />
        </a>
      </div>
      {stats && <Stats stats={stats} />}
      <ProjectGallery projects={projects} />
    </section>
  );
}
