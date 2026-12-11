import type { Project } from './github';

// Keep the homepage useful when the GitHub API is unavailable.
export const featured: Project[] = [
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
    name: 'whs-typst-templates',
    url: 'https://github.com/alex289/whs-typst-templates',
    homepage: 'https://typst.app/universe/search?q=modern-whs',
    description:
      'Unofficial Typst thesis and assignment templates for Westfälische Hochschule.',
    language: { name: 'Typst', color: '#239dad' },
    topics: ['template', 'typst', 'whs'],
    stargazerCount: null,
  },
];
