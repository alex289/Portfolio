'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Grid2x2, Minus, Play, Plus, Sparkles, Square, X } from 'lucide-react';
import { cn } from 'cn';
import {
  CODE_TO_MIDI,
  PIANO_KEYS,
  PianoEngine,
  SONGS,
  WHITE_KEY_COUNT,
  detectChord,
  midiToNormalizedX,
  type PianoVoice,
  type SongId,
} from '@/lib/piano-engine';
import { toast } from './ui/toast';

type Ripple = {
  x: number;
  born: number;
  strength: number;
};

type PianoStudioProps = {
  onClose: () => void;
  blueprint: boolean;
  onToggleBlueprint: () => void;
  onUnlockBlueprint: () => void;
};

const SONG_IDS: SongId[] = ['indigo', 'gymnopedie', 'elise'];
const VOICES: PianoVoice[] = ['felt', 'rhodes', 'chiptune'];

export function PianoStudio({
  onClose,
  blueprint,
  onToggleBlueprint,
  onUnlockBlueprint,
}: PianoStudioProps) {
  const t = useTranslations('easter-egg');

  const engineRef = useRef<PianoEngine | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const timersRef = useRef<number[]>([]);
  const pointerDownRef = useRef(false);
  const activePointerMidiRef = useRef<number | null>(null);

  const [voice, setVoice] = useState<PianoVoice>('felt');
  const [octaveShift, setOctaveShift] = useState(0);
  const [sustain, setSustain] = useState(false);
  const [activeNotes, setActiveNotes] = useState<Set<number>>(() => new Set());
  const [selectedSong, setSelectedSong] = useState<SongId>('indigo');
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [practiceStep, setPracticeStep] = useState<number | null>(null);

  const getEngine = useCallback(() => {
    if (!engineRef.current) {
      engineRef.current = new PianoEngine();
    }
    return engineRef.current;
  }, []);

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const stopDemo = useCallback(() => {
    clearScheduledTimers();
    setIsPlayingDemo(false);
    engineRef.current?.stopAll();
    setActiveNotes(new Set());
  }, [clearScheduledTimers]);

  // Clean up synth and timers on unmount
  useEffect(() => {
    return () => {
      clearScheduledTimers();
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, [clearScheduledTimers]);

  const spawnRipple = useCallback((midi: number, strength = 1) => {
    ripplesRef.current.push({
      x: midiToNormalizedX(midi),
      born: performance.now(),
      strength,
    });
    if (ripplesRef.current.length > 24) {
      ripplesRef.current.shift();
    }
  }, []);

  const triggerNoteOn = useCallback(
    (baseMidi: number, options?: { fromDemo?: boolean; velocity?: number }) => {
      const shifted = options?.fromDemo
        ? baseMidi
        : baseMidi + octaveShift * 12;
      const engine = getEngine();
      engine.noteOn(shifted, options?.velocity ?? 0.82);
      spawnRipple(baseMidi, options?.velocity ?? 0.9);

      setActiveNotes((prev) => {
        if (prev.has(baseMidi)) return prev;
        const next = new Set(prev);
        next.add(baseMidi);
        return next;
      });

      // Advance guided follow-along mode if active
      if (!options?.fromDemo) {
        setPracticeStep((currentStep) => {
          if (currentStep === null) return null;
          const song = SONGS[selectedSong];
          const expected = song.events[currentStep];
          if (!expected || expected.midi !== baseMidi) return currentStep;

          const nextStep = currentStep + 1;
          if (nextStep >= song.events.length) {
            onUnlockBlueprint();
            toast.add({
              type: 'success',
              title: t('practice-done-title'),
              description: t('practice-done-desc', {
                song: t(`songs.${selectedSong}`),
              }),
            });
            return null;
          }
          return nextStep;
        });
      }
    },
    [getEngine, octaveShift, onUnlockBlueprint, selectedSong, spawnRipple, t],
  );

  const triggerNoteOff = useCallback(
    (baseMidi: number, fromDemo = false) => {
      const shifted = fromDemo ? baseMidi : baseMidi + octaveShift * 12;
      engineRef.current?.noteOff(shifted);
      setActiveNotes((prev) => {
        if (!prev.has(baseMidi)) return prev;
        const next = new Set(prev);
        next.delete(baseMidi);
        return next;
      });
    },
    [octaveShift],
  );

  const handleVoiceChange = useCallback(
    (nextVoice: PianoVoice) => {
      setVoice(nextVoice);
      getEngine().setVoice(nextVoice);
    },
    [getEngine],
  );

  const handleSustainToggle = useCallback(
    (next: boolean) => {
      setSustain(next);
      getEngine().setSustain(next);
    },
    [getEngine],
  );

  const startDemo = useCallback(
    (songId: SongId) => {
      stopDemo();
      setPracticeStep(null);

      const song = SONGS[songId];
      const engine = getEngine();
      setVoice(song.recommendedVoice);
      engine.setVoice(song.recommendedVoice);
      setIsPlayingDemo(true);

      const beatMs = (60 / song.bpm) * 1000;
      let maxEndMs = 0;

      for (const ev of song.events) {
        const startMs = Math.round(ev.beat * beatMs);
        const durMs = Math.max(180, Math.round(ev.duration * beatMs * 0.88));
        maxEndMs = Math.max(maxEndMs, startMs + durMs + 350);

        const onTimer = window.setTimeout(() => {
          triggerNoteOn(ev.midi, { fromDemo: true, velocity: ev.velocity });
          if (ev.harmony) {
            for (const hMidi of ev.harmony) {
              engine.noteOn(hMidi, (ev.velocity ?? 0.7) * 0.48);
            }
          }
        }, startMs);

        const offTimer = window.setTimeout(() => {
          triggerNoteOff(ev.midi, true);
          if (ev.harmony) {
            for (const hMidi of ev.harmony) {
              engine.noteOff(hMidi);
            }
          }
        }, startMs + durMs);

        timersRef.current.push(onTimer, offTimer);
      }

      const endTimer = window.setTimeout(() => {
        setIsPlayingDemo(false);
        setActiveNotes(new Set());
      }, maxEndMs);
      timersRef.current.push(endTimer);
    },
    [getEngine, stopDemo, triggerNoteOff, triggerNoteOn],
  );

  const togglePractice = useCallback(() => {
    if (practiceStep !== null) {
      setPracticeStep(null);
      return;
    }
    stopDemo();
    setOctaveShift(0);
    setPracticeStep(0);
  }, [practiceStep, stopDemo]);

  // Computer keyboard handling (uses physical e.code so QWERTY & German QWERTZ match)
  useEffect(() => {
    const downCodes = new Set<string>();

    const isEditable = (target: EventTarget | null) =>
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        stopDemo();
        onClose();
        return;
      }

      if (isEditable(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) {
          handleSustainToggle(true);
        }
        return;
      }

      const midi = CODE_TO_MIDI[e.code];
      if (midi !== undefined && !downCodes.has(e.code)) {
        e.preventDefault();
        downCodes.add(e.code);
        triggerNoteOn(midi);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        handleSustainToggle(false);
        return;
      }

      const midi = CODE_TO_MIDI[e.code];
      if (midi !== undefined && downCodes.has(e.code)) {
        downCodes.delete(e.code);
        triggerNoteOff(midi);
      }
    };

    const handleWindowPointerUp = () => {
      pointerDownRef.current = false;
      if (activePointerMidiRef.current !== null) {
        triggerNoteOff(activePointerMidiRef.current);
        activePointerMidiRef.current = null;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, [handleSustainToggle, onClose, stopDemo, triggerNoteOff, triggerNoteOn]);

  // Live Indigo Harmonic Waveform & Key Ripple Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let timeData: Uint8Array<ArrayBuffer> | null = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const indigoRgb = isDark ? '129, 140, 248' : '79, 70, 229';

      // Subtle center hairline
      ctx.strokeStyle = isDark
        ? 'rgba(255, 255, 255, 0.06)'
        : 'rgba(15, 23, 42, 0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, height / 2);
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      // Draw gentle expanding key ripples
      const alive: Ripple[] = [];
      for (const r of ripplesRef.current) {
        const age = (now - r.born) / 950;
        if (age >= 1) continue;
        alive.push(r);

        const eased = 1 - Math.pow(1 - age, 3);
        const alpha = (1 - age) * 0.28 * r.strength;
        const cx = r.x * width;
        const cy = height * 0.55;
        const radius = 6 + eased * 44;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${indigoRgb}, ${alpha})`);
        grad.addColorStop(1, `rgba(${indigoRgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ripplesRef.current = alive;

      // Draw live Web Audio waveform
      const analyser = engineRef.current?.getAnalyser();
      if (analyser) {
        if (!timeData || timeData.length !== analyser.fftSize) {
          timeData = new Uint8Array(new ArrayBuffer(analyser.fftSize));
        }
        analyser.getByteTimeDomainData(timeData);

        let energy = 0;
        for (let i = 0; i < timeData.length; i++) {
          energy += Math.abs(timeData[i] - 128);
        }
        const avgEnergy = energy / timeData.length;

        ctx.strokeStyle = `rgba(${indigoRgb}, ${Math.min(0.92, 0.25 + avgEnergy * 0.08)})`;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();

        const step = width / (timeData.length - 1);
        for (let i = 0; i < timeData.length; i++) {
          const v = (timeData[i] - 128) / 128;
          // Smooth window taper at edges
          const edge = Math.sin((i / (timeData.length - 1)) * Math.PI);
          const x = i * step;
          const y = height / 2 + v * (height * 0.44) * edge;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const shiftedActiveNotes = Array.from(activeNotes).map(
    (m) => m + (isPlayingDemo ? 0 : octaveShift * 12),
  );
  const readout = detectChord(shiftedActiveNotes);

  const currentSong = SONGS[selectedSong];
  const practiceTargetMidi =
    practiceStep !== null
      ? (currentSong.events[practiceStep]?.midi ?? null)
      : null;
  const practiceProgress =
    practiceStep !== null
      ? Math.round((practiceStep / currentSong.events.length) * 100)
      : 0;

  const whiteKeys = PIANO_KEYS.filter((k) => !k.isBlack);
  const blackKeys = PIANO_KEYS.filter((k) => k.isBlack);

  return (
    <div
      role="dialog"
      aria-label={t('title')}
      className="animate-fade-up fixed inset-x-3 bottom-3 z-50 mx-auto w-auto max-w-[740px] overflow-hidden rounded-2xl border border-border/80 bg-background/95 shadow-2xl shadow-black/15 backdrop-blur-xl sm:inset-x-6 sm:bottom-5 dark:shadow-black/50">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={cn(
              'size-2 rounded-full bg-primary transition-transform duration-150',
              activeNotes.size > 0 && 'scale-125',
            )}
          />
          <span className="text-xs font-medium tracking-tight text-foreground">
            {t('title')}
          </span>
          <span className="hidden text-xs text-muted-foreground sm:inline">
            · {t('subtitle')}
          </span>
          <span className="ml-1 inline-flex min-w-16 items-center justify-center rounded-md border border-border/70 bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-foreground tabular-nums">
            {readout ?? t('ready')}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Voice selector */}
          <div className="inline-flex rounded-lg border border-border/70 bg-muted/40 p-0.5">
            {VOICES.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => handleVoiceChange(v)}
                className={cn(
                  'rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors',
                  voice === v
                    ? 'bg-background text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground',
                )}>
                {t(`voice-${v}`)}
              </button>
            ))}
          </div>

          {/* Blueprint mode toggle */}
          <button
            type="button"
            onClick={onToggleBlueprint}
            aria-pressed={blueprint}
            title={t('blueprint')}
            className={cn(
              'inline-flex h-6 items-center gap-1 rounded-md border px-2 text-[11px] font-medium transition-colors',
              blueprint
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'border-border/70 text-muted-foreground hover:text-foreground',
            )}>
            <Grid2x2 className="size-3" />
            <span className="hidden sm:inline">{t('blueprint')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopDemo();
              onClose();
            }}
            aria-label={t('close')}
            className="inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <X className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Live indigo harmonic waveform */}
      <div className="relative h-14 w-full border-b border-border/50 bg-muted/20">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="block h-full w-full"
        />
        {practiceStep !== null && (
          <div className="absolute inset-x-0 bottom-0 h-[2px] bg-border/50">
            <div
              className="h-full bg-primary transition-all duration-200"
              style={{ width: `${practiceProgress}%` }}
            />
          </div>
        )}
      </div>

      {/* Melodies & performance controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 px-4 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-1">
          {SONG_IDS.map((songId) => (
            <button
              key={songId}
              type="button"
              onClick={() => {
                setSelectedSong(songId);
                if (isPlayingDemo) startDemo(songId);
                else if (practiceStep !== null) setPracticeStep(0);
              }}
              className={cn(
                'rounded-md px-2 py-1 text-[11px] transition-colors',
                selectedSong === songId
                  ? 'bg-primary/10 font-medium text-primary'
                  : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
              )}>
              {t(`songs.${songId}`)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              isPlayingDemo ? stopDemo() : startDemo(selectedSong)
            }
            className={cn(
              'inline-flex h-6 items-center gap-1 rounded-md border px-2 text-[11px] font-medium transition-colors',
              isPlayingDemo
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'border-border/70 text-muted-foreground hover:text-foreground',
            )}>
            {isPlayingDemo ? (
              <Square className="size-2.5 fill-current" />
            ) : (
              <Play className="size-2.5 fill-current" />
            )}
            <span>{isPlayingDemo ? t('stop-demo') : t('play-demo')}</span>
          </button>

          <button
            type="button"
            onClick={togglePractice}
            aria-pressed={practiceStep !== null}
            className={cn(
              'inline-flex h-6 items-center gap-1 rounded-md border px-2 text-[11px] font-medium transition-colors',
              practiceStep !== null
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'border-border/70 text-muted-foreground hover:text-foreground',
            )}>
            <Sparkles className="size-3" />
            <span>{t('practice')}</span>
          </button>

          <button
            type="button"
            onClick={() => handleSustainToggle(!sustain)}
            aria-pressed={sustain}
            className={cn(
              'hidden h-6 items-center rounded-md border px-2 font-mono text-[11px] transition-colors sm:inline-flex',
              sustain
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'border-border/70 text-muted-foreground hover:text-foreground',
            )}>
            {t('sustain')}
          </button>

          <div className="hidden items-center rounded-md border border-border/70 sm:inline-flex">
            <button
              type="button"
              disabled={octaveShift <= -1}
              onClick={() => setOctaveShift((o) => Math.max(-1, o - 1))}
              aria-label={`${t('octave')} -1`}
              className="inline-flex size-6 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-35">
              <Minus className="size-3" />
            </button>
            <span className="px-1 font-mono text-[10px] text-muted-foreground tabular-nums">
              {octaveShift > 0 ? `+${octaveShift}` : octaveShift}
            </span>
            <button
              type="button"
              disabled={octaveShift >= 1}
              onClick={() => setOctaveShift((o) => Math.min(1, o + 1))}
              aria-label={`${t('octave')} +1`}
              className="inline-flex size-6 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-35">
              <Plus className="size-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Playable 22-key minimalist piano keyboard */}
      <div className="px-3 pt-3 pb-2.5 select-none">
        <div
          className="relative flex h-32 w-full touch-none overflow-hidden rounded-xl border border-border/80 bg-border/50 sm:h-36"
          onPointerLeave={() => {
            if (activePointerMidiRef.current !== null) {
              triggerNoteOff(activePointerMidiRef.current);
              activePointerMidiRef.current = null;
            }
          }}>
          {/* White keys */}
          {whiteKeys.map((key) => {
            const isActive = activeNotes.has(key.midi);
            const isTarget = practiceTargetMidi === key.midi;

            return (
              <button
                key={key.midi}
                type="button"
                aria-label={key.note}
                onPointerDown={(e) => {
                  e.preventDefault();
                  pointerDownRef.current = true;
                  activePointerMidiRef.current = key.midi;
                  triggerNoteOn(key.midi);
                }}
                onPointerEnter={() => {
                  if (!pointerDownRef.current) return;
                  if (activePointerMidiRef.current !== null) {
                    triggerNoteOff(activePointerMidiRef.current);
                  }
                  activePointerMidiRef.current = key.midi;
                  triggerNoteOn(key.midi);
                }}
                onPointerUp={() => {
                  pointerDownRef.current = false;
                  triggerNoteOff(key.midi);
                  activePointerMidiRef.current = null;
                }}
                className={cn(
                  'relative flex h-full flex-1 flex-col items-center justify-end border-r border-border/70 pb-2 transition-all duration-75 outline-none last:border-r-0',
                  isActive
                    ? 'bg-primary/14 shadow-inner dark:bg-primary/22'
                    : isTarget
                      ? 'bg-primary/8 dark:bg-primary/14'
                      : 'bg-background hover:bg-muted/40 dark:bg-card dark:hover:bg-muted/60',
                )}>
                {isTarget && !isActive && (
                  <span
                    aria-hidden="true"
                    className="mb-1.5 size-2 animate-pulse rounded-full bg-primary"
                  />
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 bg-primary"
                  />
                )}
                <span className="hidden font-mono text-[10px] text-muted-foreground/70 sm:inline">
                  {key.keyLabel ?? ''}
                </span>
              </button>
            );
          })}

          {/* Black keys */}
          {blackKeys.map((key) => {
            const isActive = activeNotes.has(key.midi);
            const isTarget = practiceTargetMidi === key.midi;
            const whiteWidth = 100 / WHITE_KEY_COUNT;
            const blackWidth = whiteWidth * 0.64;
            const leftPercent =
              (key.whiteIndex + 1) * whiteWidth - blackWidth / 2;

            return (
              <button
                key={key.midi}
                type="button"
                aria-label={key.note}
                style={{
                  left: `${leftPercent.toFixed(4)}%`,
                  width: `${blackWidth.toFixed(4)}%`,
                }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  pointerDownRef.current = true;
                  activePointerMidiRef.current = key.midi;
                  triggerNoteOn(key.midi);
                }}
                onPointerEnter={(e) => {
                  e.stopPropagation();
                  if (!pointerDownRef.current) return;
                  if (activePointerMidiRef.current !== null) {
                    triggerNoteOff(activePointerMidiRef.current);
                  }
                  activePointerMidiRef.current = key.midi;
                  triggerNoteOn(key.midi);
                }}
                onPointerUp={(e) => {
                  e.stopPropagation();
                  pointerDownRef.current = false;
                  triggerNoteOff(key.midi);
                  activePointerMidiRef.current = null;
                }}
                className={cn(
                  'absolute top-0 z-10 flex h-[60%] flex-col items-center justify-end rounded-b-md border border-t-0 pb-1.5 shadow-sm transition-all duration-75 outline-none',
                  isActive
                    ? 'border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25'
                    : isTarget
                      ? 'border-primary/70 bg-foreground text-background ring-2 ring-primary/50 dark:bg-zinc-950 dark:text-zinc-100'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 dark:border-zinc-700/80 dark:bg-zinc-950 dark:hover:bg-zinc-900',
                )}>
                {isTarget && !isActive && (
                  <span
                    aria-hidden="true"
                    className="mb-1 size-1.5 animate-pulse rounded-full bg-primary"
                  />
                )}
                <span className="hidden font-mono text-[9px] opacity-75 sm:inline">
                  {key.keyLabel ?? ''}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-2 text-center font-mono text-[10px] text-muted-foreground/75">
          {t('keyboard-hint')}
        </p>
      </div>
    </div>
  );
}
