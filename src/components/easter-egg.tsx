'use client';

import { useEffect } from 'react';
import { useSecrets } from './secrets/secrets-provider';

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

const SIGNATURE = String.raw`
       _
  __ _| | _____  __
 / _' | |/ _ \ \/ /
| (_| | |  __/>  <
 \__,_|_|\___/_/\_\
`;

declare global {
  interface Window {
    alex?: () => string;
  }
}

export function EasterEgg() {
  const { unlock } = useSecrets();

  // Konami code toggles terminal mode for the whole site.
  useEffect(() => {
    let index = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === KONAMI_CODE[index]) {
        index++;
        if (index === KONAMI_CODE.length) {
          index = 0;
          const enabled = document.documentElement.classList.toggle('terminal');
          if (enabled) unlock('konami');
        }
      } else {
        index = e.key === KONAMI_CODE[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [unlock]);

  // Console signature, plus a function for the curious.
  useEffect(() => {
    window.alex = () => {
      unlock('console');
      return 'You found me. Next: try the ⌘K palette and type "sudo".';
    };

    console.log(
      `%c${SIGNATURE}%c\nCurious? Call alex() to say hi.`,
      'color: #6b70c9; font-family: monospace;',
      'color: #888; font-size: 12px;',
    );

    return () => {
      delete window.alex;
    };
  }, [unlock]);

  return null;
}
