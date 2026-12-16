import profilePic from '../../../public/static/images/konietzko_alexander.jpg';
import { CopyEmailButton } from '@/components/copy-email-button';
import { HoloCard } from '@/components/holo-card';
import GitHubIcon from '@/components/icons/github';
import LinkedInIcon from '@/components/icons/linkedin';
import { ProjectCard } from '@/components/projects/project-card';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getProjects } from '@/lib/github';
import { ArrowRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Home() {
  const [projects, t] = await Promise.all([
    getProjects(3),
    getTranslations('pages.home'),
  ]);

  return (
    <div className="mx-auto max-w-3xl px-6 pt-14 pb-8 sm:pt-20">
      {/* Hero */}
      <section className="animate-fade-up flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-primary"
            />
            <span>{t('location')}</span>
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            {t('name')}
          </h1>

          <p className="mt-1.5 text-base text-foreground/80 sm:text-lg">
            {t('title')}
          </p>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {t('tagline')}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Link
              href="/about"
              className="group inline-flex h-8 items-center gap-1.5 rounded-md border border-border/80 bg-card/60 px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent/60">
              <span>{t('about-link')}</span>
              <ArrowRight className="size-3.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>

            <a
              href="https://github.com/alex289"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border/80 bg-card/60 px-2.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
              <GitHubIcon className="size-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/alexander-konietzko/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border/80 bg-card/60 px-2.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground">
              <LinkedInIcon className="size-3.5" />
              <span>LinkedIn</span>
            </a>

            <CopyEmailButton />
          </div>
        </div>

        <HoloCard className="w-24 shrink-0 rounded-full sm:w-28">
          <Image
            alt="Alexander Konietzko"
            height={500}
            width={500}
            src={profilePic}
            placeholder="blur"
            sizes="112px"
            preload
            className="block h-auto w-full"
          />
        </HoloCard>
      </section>

      {/* Current snapshot */}
      <section className="mt-12 grid grid-cols-1 gap-5 border-y border-border/60 py-5 sm:grid-cols-3 sm:gap-6">
        <div>
          <p className="font-mono text-[10px] tracking-wider text-muted-foreground/80 uppercase">
            {t('now.work-label')}
          </p>
          <p className="mt-1 text-sm text-foreground/90">
            {t('now.work-value')}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] tracking-wider text-muted-foreground/80 uppercase">
            {t('now.study-label')}
          </p>
          <p className="mt-1 text-sm text-foreground/90">
            {t('now.study-value')}
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] tracking-wider text-muted-foreground/80 uppercase">
            {t('now.stack-label')}
          </p>
          <p className="mt-1 text-sm text-foreground/90">
            {t('now.stack-value')}
          </p>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="mt-14">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="flex items-center gap-2 text-sm font-medium tracking-tight text-foreground">
            <span className="font-mono text-xs text-primary/80">01</span>
            <span>{t('projects')}</span>
          </h2>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-primary">
            <span>{t('more-projects')}</span>
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {projects.length > 0 ? (
          <div className="mt-3 divide-y divide-border/60">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.name}
                project={project}
                variant="row"
                index={idx}
              />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-sm text-muted-foreground">
            {t('no-projects')}
          </p>
        )}
      </section>

      {/* Quiet Guestbook Nudge */}
      <section className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-border/60 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <span>{t('guestbook-cta-prefix')}</span>
        <Link
          href="/guestbook"
          className="group inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary">
          <span>{t('guestbook-cta-link')}</span>
          <ArrowRight className="size-3.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
        </Link>
      </section>
    </div>
  );
}
