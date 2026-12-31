'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState } from 'react';
import { OPEN_PIANO_EVENT } from './piano-trigger';

const PianoStudio = dynamic(
  () => import('./piano-studio').then((mod) => mod.PianoStudio),
  { ssr: false },
);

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

const SECRET_WORDS = ['piano', 'indigo', 'chopin'];

export function EasterEgg() {
  const [open, setOpen] = useState(false);
  const [blueprint, setBlueprint] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('studio-blueprint', blueprint);
    return () => {
      document.body.classList.remove('studio-blueprint');
    };
  }, [blueprint]);

  useEffect(() => {
    let konamiIndex = 0;
    let buffer = '';

    const isEditable = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (open || isEditable(e.target) || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

      // Check Konami code sequence
      if (key === KONAMI_CODE[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === KONAMI_CODE.length) {
          setOpen(true);
          konamiIndex = 0;
          buffer = '';
          return;
        }
      } else {
        konamiIndex = key === KONAMI_CODE[0] ? 1 : 0;
      }

      // Check secret word triggers ("piano", "indigo", "chopin")
      if (key.length === 1 && /^[a-z]$/.test(key)) {
        buffer = (buffer + key).slice(-10);
        if (SECRET_WORDS.some((word) => buffer.endsWith(word))) {
          setOpen(true);
          buffer = '';
        }
      }
    };

    const handleCustomOpen = () => {
      setOpen((prev) => !prev);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener(OPEN_PIANO_EVENT, handleCustomOpen);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener(OPEN_PIANO_EVENT, handleCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    console.log(
      '%c♪ alexanderkonietzko · studio\n%cTry typing "piano" or ↑↑↓↓←→←→BA',
      'color: #6366f1; font-weight: 600; font-size: 13px;',
      'color: #71717a; font-size: 11px;',
    );
  }, []);

  const handleClose = useCallback(() => setOpen(false), []);
  const handleToggleBlueprint = useCallback(
    () => setBlueprint((prev) => !prev),
    [],
  );
  const handleUnlockBlueprint = useCallback(() => setBlueprint(true), []);

  if (!open) return null;

  return (
    <PianoStudio
      onClose={handleClose}
      blueprint={blueprint}
      onToggleBlueprint={handleToggleBlueprint}
      onUnlockBlueprint={handleUnlockBlueprint}
    />
  );
}
