'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Lightbulb, Piano as PianoIcon, X } from 'lucide-react';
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

// The ESP32 project maps C major to lights on and F minor to lights off.
// Accept arpeggios too, so both chords are playable with one finger.
const lightsOn = [0, 4, 7];
const lightsOff = [5, 8, 0];
const initialLamp = { lit: false, played: [] as number[] };

function addNote(lamp: typeof initialLamp, index: number) {
  const pitch = index % 12;
  const target = lamp.lit ? lightsOff : lightsOn;
  if (!target.includes(pitch)) return { ...lamp, played: [] };
  if (lamp.played.includes(pitch)) return lamp;
  const played = [...lamp.played, pitch];
  return played.length === target.length
    ? { lit: !lamp.lit, played: [] }
    : { ...lamp, played };
}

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
  const [lamp, setLamp] = useState(initialLamp);
  const target = lamp.lit ? lightsOff : lightsOn;
  const [unavailable, setUnavailable] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const waves = useRef<SVGGElement>(null);
  const keyboard = useRef<HTMLDivElement>(null);

  function play(index: number) {
    setLamp((previous) => addNote(previous, index));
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
      setLamp(initialLamp);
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
      data-lit={lamp.lit}
      data-open={open}
      className="piano-banner relative isolate -mx-2 flex h-43 items-center justify-center overflow-hidden rounded-xl text-white max-sm:data-[open=true]:h-63 sm:-mx-6 sm:h-49 sm:rounded-2xl">
      <svg
        aria-hidden="true"
        viewBox="0 0 880 196"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-1 size-full motion-safe:transition-opacity"
        style={{ opacity: open ? 0.3 : 1 }}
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
        onClick={() => {
          setOpen(!open);
          setLamp(initialLamp);
          setUnavailable(false);
        }}>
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
          <div className="flex w-full flex-col items-center justify-center gap-4 px-4 pb-7 sm:flex-row sm:gap-8 sm:px-16 sm:pb-0 sm:pl-22 md:gap-12">
            <div className="flex items-center gap-3 sm:w-50 sm:shrink-0 sm:flex-col sm:gap-2 sm:text-center">
              <Lightbulb
                aria-hidden="true"
                className="size-8 stroke-[1.6] data-[lit=true]:fill-amber-200 data-[lit=true]:text-amber-100 data-[lit=true]:drop-shadow-[0_0_12px_#facc15]"
                data-lit={lamp.lit}
              />
              <div aria-live="polite" aria-atomic="true">
                <p className="text-sm font-semibold">
                  {lamp.lit ? t('light-off') : t('light-on')}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs sm:justify-center">
                  {lamp.lit ? t('f-minor') : t('c-major')}
                  {target.map((index) => (
                    <kbd
                      key={index}
                      data-played={lamp.played.includes(index)}
                      className="grid size-5 place-items-center rounded border border-white/40 font-sans font-medium data-[played=true]:bg-white data-[played=true]:text-indigo-950">
                      {keys[index][1]}
                    </kbd>
                  ))}
                </p>
              </div>
            </div>
            <div
              ref={keyboard}
              className="relative flex h-24 w-full max-w-90 gap-0.5 rounded-lg bg-[#151533] p-1 shadow-xl sm:h-28">
              {keys.map(([note, letter, position], index) => {
                const sharp = note.includes('♯');
                return (
                  <button
                    key={note}
                    type="button"
                    aria-label={note}
                    aria-keyshortcuts={letter}
                    data-target={target.includes(index)}
                    data-played={lamp.played.includes(index)}
                    title={note}
                    className={`group touch-none rounded-b-sm pb-1.5 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-indigo-400 ${sharp ? 'absolute z-10 h-[55%] w-[7%] -translate-x-1/2 bg-[#181934] text-white/80 data-[played=true]:bg-indigo-700' : 'flex-1 bg-white text-indigo-950/70 data-[played=true]:bg-indigo-200'}`}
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
                    <span className="flex h-full flex-col items-center justify-end gap-1 group-data-[target=true]:font-bold">
                      <span className="hidden size-1.5 rounded-full bg-indigo-400 group-data-[played=true]:bg-indigo-600 group-data-[target=true]:block" />
                      {letter}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
    </div>
  );
}
