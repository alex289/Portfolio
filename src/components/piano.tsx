'use client';

import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { FUR_ELISE, NOTES, playNote, type NoteName } from '@/lib/piano';
import { useSecrets } from './secrets/secrets-provider';

const WHITE_KEY_STEP = 15;

const KEYS = (() => {
  let whiteIndex = 0;
  return NOTES.map((note) =>
    note.black
      ? { ...note, left: whiteIndex * WHITE_KEY_STEP - 5 }
      : { ...note, left: whiteIndex++ * WHITE_KEY_STEP },
  );
})();
const WHITE_KEYS = KEYS.filter((key) => !key.black);
const BLACK_KEYS = KEYS.filter((key) => key.black);
const WIDTH = WHITE_KEYS.length * WHITE_KEY_STEP + 1;

/** A one-octave piano in the footer. Playing the opening of Für Elise unlocks a secret. */
export function Piano() {
  const t = useTranslations('layout.footer');
  const { unlock } = useSecrets();
  const played = useRef<NoteName[]>([]);

  function press(name: NoteName) {
    playNote(name);
    played.current = [...played.current, name].slice(-FUR_ELISE.length);
    if (played.current.join() === FUR_ELISE.join()) {
      played.current = [];
      unlock('piano');
    }
  }

  return (
    <div
      role="group"
      aria-label={t('piano')}
      className="relative h-9"
      style={{ width: WIDTH }}>
      {WHITE_KEYS.map((key) => (
        <button
          key={key.name}
          type="button"
          aria-label={key.name}
          onPointerDown={() => press(key.name)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              press(key.name);
            }
          }}
          className="absolute top-0 h-9 w-4 rounded-b-[3px] border bg-card transition-colors active:bg-accent"
          style={{ left: key.left }}
        />
      ))}
      {BLACK_KEYS.map((key) => (
        <button
          key={key.name}
          type="button"
          aria-label={key.name}
          onPointerDown={() => press(key.name)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              press(key.name);
            }
          }}
          className="absolute top-0 z-10 h-[22px] w-2.5 rounded-b-[2px] bg-foreground transition-colors active:bg-primary"
          style={{ left: key.left }}
        />
      ))}
    </div>
  );
}
