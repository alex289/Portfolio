'use client';

import { cn } from 'cn';
import { Lightbulb } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { findChord, noteNames, type Chord } from '@/lib/chords';
import { Village } from './village';

const whites = [0, 2, 4, 5, 7, 9, 11];
// Pitch and position of the black keys, in white keys from the left.
const blacks = [
  [1, 1],
  [3, 2],
  [6, 4],
  [8, 5],
  [10, 6],
];
// Narrow screens only get the middle octave, so the keys stay easy to hit.
const octaves = [
  { start: 48, className: 'hidden @4xl:block' },
  { start: 60, className: 'block' },
  { start: 72, className: 'hidden @lg:block' },
];
// Physical keys, so the layout of the keyboard does not matter.
const keyboard = [
  'KeyA',
  'KeyW',
  'KeyS',
  'KeyE',
  'KeyD',
  'KeyF',
  'KeyT',
  'KeyG',
  'KeyY',
  'KeyH',
  'KeyU',
  'KeyJ',
  'KeyK',
];
// How long a note sounds. A released note still counts for this long, so chords
// also work with a mouse.
const RING_MS = 1600;

let audio: AudioContext | undefined;

function sound(note: number) {
  audio ??= new AudioContext();
  void audio.resume();
  const now = audio.currentTime;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = 'triangle';
  oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + RING_MS / 1000);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + RING_MS / 1000);
}

export function PianoHero({ children }: { children: ReactNode }) {
  const t = useTranslations('pages.home.piano');
  const [down, setDown] = useState<number[]>([]);
  const [ringing, setRinging] = useState<number[]>([]);
  const [chord, setChord] = useState<Chord>({
    name: 'Cmaj7',
    pitches: [0, 4, 7, 11],
  });
  // Every ringing note, with the timer that ends it once it was released.
  const notes = useRef(new Map<number, number | undefined>());

  useEffect(() => {
    const timers = notes.current;
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, []);

  function press(note: number) {
    clearTimeout(notes.current.get(note));
    notes.current.set(note, undefined);
    sound(note);
    const current = [...notes.current.keys()];
    setDown((held) => [...held.filter((other) => other !== note), note]);
    setRinging(current);
    const found = findChord(current);
    if (found) setChord(found);
  }

  function release(note: number) {
    if (!notes.current.has(note) || notes.current.get(note)) return;
    setDown((held) => held.filter((other) => other !== note));
    const timer = window.setTimeout(() => {
      notes.current.delete(note);
      setRinging([...notes.current.keys()]);
    }, RING_MS);
    notes.current.set(note, timer);
  }

  function handleKey(event: KeyboardEvent) {
    const index = keyboard.indexOf(event.code);
    if (index < 0 || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.type === 'keyup') release(60 + index);
    else if (!event.repeat) press(60 + index);
  }

  const renderKey = (note: number, className: string, left?: string) => (
    <button
      key={note}
      type="button"
      tabIndex={-1}
      aria-label={noteNames[note % 12] + (Math.floor(note / 12) - 1)}
      data-down={down.includes(note)}
      style={left ? { left } : undefined}
      className={cn('touch-pan-y outline-none select-none', className)}
      onPointerDown={(event) => {
        // Touch would stay bound to the first key, which prevents gliding.
        event.currentTarget.releasePointerCapture(event.pointerId);
        if (event.button === 0) press(note);
      }}
      onPointerEnter={(event) => event.buttons === 1 && press(note)}
      onPointerUp={() => release(note)}
      onPointerLeave={() => release(note)}
      onPointerCancel={() => release(note)}
      onClick={(event) => {
        // Screen readers click without a pointer.
        if (event.detail !== 0) return;
        press(note);
        release(note);
      }}
    />
  );

  return (
    <section className="overflow-hidden rounded-xl border bg-card shadow-xs">
      <div className="relative isolate flex flex-col @2xl:min-h-84 @2xl:justify-center">
        <div className="order-last aspect-5/2 @2xl:absolute @2xl:inset-0 @2xl:-z-10 @2xl:aspect-auto">
          <Village lit={new Set([...ringing, ...chord.pitches].map(pitch))} />
        </div>
        <div className="bg-[#d6d8f8] p-5 pb-2 @2xl:bg-transparent @2xl:p-8 dark:bg-[#0f0f26] @2xl:dark:bg-transparent">
          {children}
        </div>
        <output className="absolute top-4 right-4 flex h-7 items-center gap-1.5 rounded-full bg-card/85 pr-3 pl-2 font-mono text-xs font-medium shadow-xs">
          <Lightbulb className="size-3.5 fill-[#ffcb6b] text-[#b7791f] dark:text-[#ffcb6b]" />
          {chord.name}
        </output>
      </div>

      <div
        role="application"
        aria-label={t('label')}
        tabIndex={0}
        onKeyDown={handleKey}
        onKeyUp={handleKey}
        onBlur={(event) => {
          // Clicking another key only moves the focus within the piano.
          if (!event.currentTarget.contains(event.relatedTarget)) {
            down.forEach(release);
          }
        }}
        className="flex h-24 border-y border-zinc-900 bg-zinc-900 outline-none focus-visible:ring-3 focus-visible:ring-brand focus-visible:ring-inset @2xl:h-28">
        {octaves.map(({ start, className }) => (
          <div key={start} className={cn('relative flex-1', className)}>
            <div className="flex h-full gap-px pr-px">
              {whites.map((step) =>
                renderKey(
                  start + step,
                  'flex-1 rounded-b-md bg-linear-to-b from-zinc-200 to-white to-25% hover:to-zinc-100 data-[down=true]:from-[#ffd98a] data-[down=true]:to-[#ffe9bd]',
                ),
              )}
            </div>
            {blacks.map(([step, position]) =>
              renderKey(
                start + step,
                'absolute top-0 h-3/5 w-[8.6%] -translate-x-1/2 rounded-b-sm bg-zinc-900 shadow-[inset_0_-3px_0_rgb(255_255_255/14%)] hover:bg-zinc-700 data-[down=true]:bg-[#d99a2b]',
                `${(position / 7) * 100}%`,
              ),
            )}
          </div>
        ))}
      </div>

      <p className="px-5 py-3 text-xs text-muted-foreground @2xl:px-8">
        {t.rich('hint', {
          keys: (chunks) => (
            <span className="pointer-coarse:hidden">{chunks}</span>
          ),
          link: (chunks) => (
            <a
              href="https://github.com/alex289/piano-esp-mqtt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-current">
              {chunks}
            </a>
          ),
        })}
      </p>
    </section>
  );
}

const pitch = (note: number) => note % 12;
