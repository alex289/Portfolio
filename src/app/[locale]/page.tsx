import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import profile from '../../../public/static/images/konietzko_alexander.jpg';
import { Piano } from '@/components/piano';
import { ProjectCard } from '@/components/projects/project-card';
import SocialIcons from '@/components/social-icons';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getFeaturedProjects } from '@/lib/github';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Home() {
  const [projects, t] = await Promise.all([
    getFeaturedProjects(),
    getTranslations('pages.home'),
  ]);

  return (
    <div className="site-width">
      <section>
        <Piano />
        <div className="flex items-end justify-between pb-5">
          <Image
            alt="Alexander Konietzko"
            src={profile}
            preload
            placeholder="blur"
            sizes="112px"
            className="relative -mt-10 size-22 rounded-full bg-background ring-5 ring-background sm:-mt-14 sm:size-28"
          />
          <SocialIcons labels />
        </div>
        <h1 className="page-title">Alexander Konietzko</h1>
        <p className="mt-4 max-w-[42rem] text-[16px] leading-relaxed tracking-[-0.01em] text-muted-foreground sm:text-lg">
          {t.rich('intro', {
            netgo: (chunks) => (
              <a
                className="font-medium text-foreground hover:text-primary"
                href="https://netgo.de"
                target="_blank"
                rel="noopener noreferrer">
                {chunks}
              </a>
            ),
          })}
        </p>
        <Link href="/about" className="text-link mt-4">
          {t('about')}
          <ArrowRight className="size-4" />
        </Link>
      </section>
      <section className="mt-12 sm:mt-14" aria-labelledby="selected">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="section-title" id="selected">
            {t('projects')}
          </h2>
          <Link href="/projects" className="text-link">
            {t('more-projects')}
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="divide-y border-y">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} featured />
          ))}
        </div>
        {!projects.length && (
          <p className="py-5 text-muted-foreground">{t('no-projects')}</p>
        )}
      </section>
      <section className="my-12 flex flex-wrap items-center justify-between gap-4 sm:my-14">
        <div>
          <h2 className="section-title">{t('guestbook')}</h2>
          <p className="mt-2 text-muted-foreground">{t('invitation')}</p>
        </div>
        <Link href="/guestbook" className="text-link">
          {t('sign')}
          <ArrowRight className="size-4" />
        </Link>
      </section>
    </div>
  );
}
