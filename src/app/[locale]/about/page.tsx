import { Age } from '@/components/age';
import { PageHeader } from '@/components/page-header';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { House, Piano } from 'lucide-react';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('pages.about');
  return { title: t('title') };
}

const skills = {
  languages: [
    'TypeScript',
    'JavaScript',
    'C#',
    'Go',
    'Rust',
    'Python',
    'Java',
    'HTML / CSS',
    'Typst',
  ],
  frameworks: [
    'React',
    'Next.js',
    'Astro',
    '.NET',
    'Tailwind CSS',
    'shadcn/ui',
  ],
  tools: [
    'Git & GitHub',
    'Docker',
    'Kubernetes',
    'Terraform',
    'PostgreSQL',
    'Redis',
    'RabbitMQ',
    'Traefik',
    'Vercel',
    'Linux',
  ],
} as const;

const outboundLink = (href: string) =>
  function OutboundLink(chunks: ReactNode) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
        {chunks}
      </a>
    );
  };

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-wrap gap-x-8 gap-y-4 border-t py-14">
      <h2 className="flex-[0_0_220px] font-mono text-[13px] font-medium text-muted-foreground uppercase">
        {title}
      </h2>
      <div className="min-w-0 flex-[999_1_480px]">{children}</div>
    </section>
  );
}

function BeltIcon() {
  return (
    <svg aria-hidden="true" width="64" height="28" viewBox="0 0 64 28">
      <rect x="0" y="10" width="64" height="8" rx="1" fill="currentColor" />
      <rect x="50" y="10" width="4" height="8" className="fill-primary" />
      <path
        d="M26 6l6 8 6-8M26 22l6-8 6 8"
        stroke="currentColor"
        strokeWidth="5"
        fill="none"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default async function About() {
  'use cache';
  const t = await getTranslations('pages.about');

  const birthDate = new Date(2002, 1, 1);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();

  const experience = [
    { role: t('netgo-role'), org: t('netgo-org') },
    { role: t('wh-role'), org: t('wh-org') },
  ];

  const skillGroups = [
    { title: t('languages'), items: skills.languages },
    { title: t('frameworks'), items: skills.frameworks },
    { title: t('tools'), items: skills.tools },
  ];

  const hobbies = [
    {
      title: t('piano'),
      text: t('piano-text'),
      icon: <Piano aria-hidden="true" className="size-7" strokeWidth={1.5} />,
    },
    { title: t('jiujitsu'), text: t('jiujitsu-text'), icon: <BeltIcon /> },
    {
      title: t('smarthome'),
      text: t('smarthome-text'),
      icon: <House aria-hidden="true" className="size-7" strokeWidth={1.5} />,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 md:px-8">
      <PageHeader eyebrow="~/about" title={t('title')} />

      <div className="-mt-2 flex max-w-2xl flex-col gap-5 pb-16 text-lg leading-relaxed text-secondary-foreground/90 sm:text-[19px]">
        <p>
          {t.rich('bio-1', {
            age,
            counter: (chunks) => <Age>{chunks}</Age>,
          })}
        </p>
        <p>
          {t.rich('bio-2', {
            netgo: outboundLink('https://netgo.de'),
            wh: outboundLink('https://w-hs.de'),
          })}
        </p>
        <p>{t('bio-3')}</p>
      </div>

      <Section title={t('experienceTitle')}>
        <ol className="flex flex-col gap-7">
          {experience.map((item) => (
            <li key={item.role}>
              <p className="text-[17px] font-medium">{item.role}</p>
              <p className="mt-0.5 text-muted-foreground">{item.org}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={t('skillsTitle')}>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-[15px] font-medium">{group.title}</h3>
              <ul className="flex flex-col gap-1.5 text-[15px] text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title={t('offTitle')}>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {hobbies.map((hobby) => (
            <div
              key={hobby.title}
              className="flex flex-col gap-3.5 rounded-2xl border bg-card p-5">
              <div className="flex h-7 items-center">{hobby.icon}</div>
              <div>
                <p className="font-medium">{hobby.title}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {hobby.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Link
        href="/projects"
        className="mt-4 inline-flex text-[15px] text-primary hover:underline">
        {t('my-projects')} →
      </Link>
    </div>
  );
}
