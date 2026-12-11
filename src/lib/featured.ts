import type { Project } from './github';

// Keep the homepage useful when the GitHub API is unavailable.
export const featured: Project[] = [
  {
    name: 'Portfolio',
    url: 'https://github.com/alex289/Portfolio',
    homepage: 'https://alexanderkonietzko.com',
    description:
      'My personal site, built with Next.js, shadcn/ui, Drizzle and Better Auth.',
    language: { name: 'TypeScript', color: '#3178c6' },
    topics: ['nextjs', 'shadcn-ui', 'drizzle', 'better-auth'],
    stargazerCount: null,
  },
  {
    name: 'marp-collab',
    url: 'https://github.com/alex289/marp-collab',
    homepage: '',
    description:
      'A collaborative editor for writing Marp presentations together in real time.',
    language: { name: 'TypeScript', color: '#3178c6' },
    topics: ['collaboration', 'marp', 'yjs'],
    stargazerCount: null,
  },
  {
    name: 'piano-esp-mqtt',
    url: 'https://github.com/alex289/piano-esp-mqtt',
    homepage: '',
    description:
      'An ESP32 that listens to my piano and sends the chords I play to Home Assistant over MQTT.',
    language: { name: 'C', color: '#555555' },
    topics: [],
    stargazerCount: null,
  },
];
