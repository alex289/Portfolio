'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Piano as PianoIcon, X } from 'lucide-react';
import { useTranslations } from 'next-intl';

const keys = [
  ['C4', 'A', 0],
  ['C♯4', 'W', 1],
  ['D4', 'S', 1],
  ['D♯4', 'E', 2],
  ['E4', 'D', 2],
  ['F4', 'F', 3],
  ['F♯4', 'T', 4],
  ['G4', 'G', 4],
  ['G♯4', 'Y', 5],
  ['A4', 'H', 5],
  ['A♯4', 'U', 6],
  ['B4', 'J', 6],
  ['C5', 'K', 7],
] as const;

// Vary the Bézier control points across the band to draw a twisting ribbon.
const strands = Array.from({ length: 49 }, (_, i) => {
  const t = i / 48;
  return `M-20 ${53 + 173 * t}
    C${160 - 90 * t} ${-84 + 350 * t} ${183 + 165 * t} ${300 - 379 * t} ${397 + 98 * t} ${124 - 16 * t}
    S${655 + 5 * t} ${-54 + 390 * t} 910 ${128 - 105 * t}`;
});

function strike(context: AudioContext, semitone: number) {
  const now = context.currentTime;
  const frequency = 440 * 2 ** ((semitone - 9) / 12);
  for (const [index, strength] of [0.105, 0.045, 0.016, 0.009].entries()) {
    const tone = context.createOscillator();
    const envelope = context.createGain();
    const end = now + 2.4 / (index + 1);
    tone.frequency.value = frequency * (index + 1);
    envelope.gain.setValueAtTime(0, now);
    envelope.gain.linearRampToValueAtTime(strength, now + 0.009);
    envelope.gain.exponentialRampToValueAtTime(0.0001, end);
    tone.connect(envelope).connect(context.destination);
    tone.start(now);
    tone.stop(end);
  }
}

export function Piano() {
  const t = useTranslations('pages.home');
  const [open, setOpen] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const waves = useRef<SVGGElement>(null);
  const keyboard = useRef<HTMLDivElement>(null);

  function play(index: number) {
    try {
      const context = (audio.current ??= new AudioContext());
      if (context.state === 'suspended')
        void context.resume().catch(() => setUnavailable(true));
      strike(context, index);
    } catch {
      setUnavailable(true);
      return;
    }
    const key = keyboard.current?.children[index];
    key?.animate([{ backgroundColor: '#9893ff' }, {}], { duration: 350 });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    waves.current?.animate(
      [
        { transform: 'translateY(0)' },
        {
          transform: `translateY(${index % 2 ? 10 : -10}px)`,
          strokeOpacity: 0.9,
          offset: 0.16,
        },
        { transform: 'translateY(0)' },
      ],
      { duration: 720, easing: 'ease-out' },
    );
  }

  function handleKey(event: KeyboardEvent) {
    if (!open || event.metaKey || event.ctrlKey || event.altKey || event.repeat)
      return;
    if (event.key === 'Escape') {
      setOpen(false);
      toggle.current?.focus();
      return;
    }
    const index = keys.findIndex(
      ([, letter]) => letter === event.key.toUpperCase(),
    );
    if (index >= 0) play(index);
  }

  useEffect(() => {
    if (!open) return;
    toggle.current?.focus({ preventScroll: true });
    return () => {
      void audio.current?.close();
      audio.current = null;
    };
  }, [open]);

  return (
    <div
      role="group"
      aria-label={t('play-piano')}
      onKeyDown={handleKey}
      className="piano-banner relative isolate -mx-2 flex h-43 items-center justify-center overflow-hidden rounded-xl sm:-mx-6 sm:h-49 sm:rounded-2xl">
      <svg
        aria-hidden="true"
        viewBox="0 0 880 196"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-10 size-full"
        fill="none">
        <g ref={waves} stroke="#d4d7ff" strokeOpacity=".53" strokeWidth=".85">
          {strands.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </svg>
      <button
        ref={toggle}
        type="button"
        className="absolute top-2 right-2 z-10 inline-flex h-9 items-center gap-2 rounded-lg border border-white/25 bg-indigo-950/25 px-2.5 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:bg-indigo-950/50 focus-visible:outline-white sm:top-4 sm:right-4"
        aria-label={open ? t('close-piano') : t('play-piano')}
        aria-expanded={open}
        onClick={() => setOpen(!open)}>
        {open ? (
          <X className="size-4" />
        ) : (
          <>
            <PianoIcon className="size-4" />
            {t('play-piano')}
          </>
        )}
      </button>
      {open &&
        (unavailable ? (
          <p role="status" className="bg-indigo-950 p-2 text-sm text-white">
            {t('no-audio')}
          </p>
        ) : (
          <div
            ref={keyboard}
            className="relative flex h-19 w-[79%] max-w-90 gap-0.5 rounded-lg bg-[#151533] p-1 shadow-xl sm:h-28 sm:translate-y-1">
            {keys.map(([note, letter, position], index) => {
              const sharp = note.includes('♯');
              return (
                <button
                  key={note}
                  type="button"
                  aria-label={note}
                  aria-keyshortcuts={letter}
                  className={`touch-none rounded-b-sm pb-1.5 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-indigo-400 ${sharp ? 'absolute z-10 h-[55%] w-[7%] -translate-x-1/2 bg-[#181934] text-white/75' : 'flex-1 bg-white text-indigo-950/65'}`}
                  style={
                    sharp
                      ? { left: `calc(4px + (100% - 8px) * ${position / 8})` }
                      : undefined
                  }
                  onPointerDown={(event) => {
                    if (event.button === 0) play(index);
                  }}
                  onClick={(event) => {
                    if (event.detail === 0) play(index);
                  }}>
                  <span className="flex h-full items-end justify-center">
                    {letter}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
    </div>
  );
}
