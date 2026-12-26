import profilePic from '../../../public/static/images/konietzko_alexander.jpg';
import { PianoHero } from '@/components/hero/piano';
import { HoloCard } from '@/components/holo-card';
import { ProjectCard } from '@/components/projects/project-card';
import SocialIcons from '@/components/social-icons';
import { Button } from '@/components/ui/button';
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
    <>
      <PianoHero>
        <HoloCard className="w-18 rounded-full @2xl:w-22">
          <Image
            alt="Alexander Konietzko"
            height={500}
            width={500}
            src={profilePic}
            placeholder="blur"
            sizes="88px"
            preload
            className="block h-auto w-full"
          />
        </HoloCard>
        <h1 className="mt-4 text-3xl leading-tight font-semibold tracking-[-0.03em] @2xl:text-4xl">
          <span className="block text-sm font-normal tracking-normal text-foreground/70">
            {t('greeting')}
          </span>
          {t('name')}
        </h1>
        <p className="mt-1.5 text-foreground/80 @2xl:max-w-[45%]">
          {t('title')}
        </p>
        <p className="mt-2 text-sm text-foreground/70 @2xl:max-w-[42%]">
          {t('tagline')}
        </p>
        <div className="mt-5">
          <SocialIcons labels />
        </div>
      </PianoHero>

      <div className="mt-8 mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-[-0.02em]">
          {t('projects')}
        </h2>
        <Button
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/projects" />}>
          {t('more-projects')}
          <ArrowRight />
        </Button>
      </div>

      {projects.length > 0 ? (
        <div className="grid gap-4 @lg:grid-cols-2 @4xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">
          {t('no-projects')}
        </p>
      )}
    </>
  );
}
