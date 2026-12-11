export type PianoVoice = 'felt' | 'rhodes' | 'chiptune';

export type PianoKeyDef = {
  midi: number;
  note: string;
  isBlack: boolean;
  whiteIndex: number;
  code?: string;
  keyLabel?: string;
};

export type SongId = 'indigo' | 'gymnopedie' | 'elise';

export type SongEvent = {
  /** Time offset in beats from song start */
  beat: number;
  /** Duration in beats */
  duration: number;
  /** Primary melody MIDI note (inside keyboard range C4–A5) */
  midi: number;
  /** Optional soft accompaniment MIDI notes played during auto-play */
  harmony?: number[];
  /** Velocity 0..1 */
  velocity?: number;
};

export type SongDef = {
  id: SongId;
  bpm: number;
  recommendedVoice: PianoVoice;
  events: SongEvent[];
};

const NOTE_NAMES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
] as const;

export const PIANO_KEYS: PianoKeyDef[] = [
  {
    midi: 60,
    note: 'C4',
    isBlack: false,
    whiteIndex: 0,
    code: 'KeyA',
    keyLabel: 'A',
  },
  {
    midi: 61,
    note: 'C#4',
    isBlack: true,
    whiteIndex: 0,
    code: 'KeyW',
    keyLabel: 'W',
  },
  {
    midi: 62,
    note: 'D4',
    isBlack: false,
    whiteIndex: 1,
    code: 'KeyS',
    keyLabel: 'S',
  },
  {
    midi: 63,
    note: 'D#4',
    isBlack: true,
    whiteIndex: 1,
    code: 'KeyE',
    keyLabel: 'E',
  },
  {
    midi: 64,
    note: 'E4',
    isBlack: false,
    whiteIndex: 2,
    code: 'KeyD',
    keyLabel: 'D',
  },
  {
    midi: 65,
    note: 'F4',
    isBlack: false,
    whiteIndex: 3,
    code: 'KeyF',
    keyLabel: 'F',
  },
  {
    midi: 66,
    note: 'F#4',
    isBlack: true,
    whiteIndex: 3,
    code: 'KeyT',
    keyLabel: 'T',
  },
  {
    midi: 67,
    note: 'G4',
    isBlack: false,
    whiteIndex: 4,
    code: 'KeyG',
    keyLabel: 'G',
  },
  {
    midi: 68,
    note: 'G#4',
    isBlack: true,
    whiteIndex: 4,
    code: 'KeyY',
    keyLabel: 'Y',
  },
  {
    midi: 69,
    note: 'A4',
    isBlack: false,
    whiteIndex: 5,
    code: 'KeyH',
    keyLabel: 'H',
  },
  {
    midi: 70,
    note: 'A#4',
    isBlack: true,
    whiteIndex: 5,
    code: 'KeyU',
    keyLabel: 'U',
  },
  {
    midi: 71,
    note: 'B4',
    isBlack: false,
    whiteIndex: 6,
    code: 'KeyJ',
    keyLabel: 'J',
  },
  {
    midi: 72,
    note: 'C5',
    isBlack: false,
    whiteIndex: 7,
    code: 'KeyK',
    keyLabel: 'K',
  },
  {
    midi: 73,
    note: 'C#5',
    isBlack: true,
    whiteIndex: 7,
    code: 'KeyO',
    keyLabel: 'O',
  },
  {
    midi: 74,
    note: 'D5',
    isBlack: false,
    whiteIndex: 8,
    code: 'KeyL',
    keyLabel: 'L',
  },
  {
    midi: 75,
    note: 'D#5',
    isBlack: true,
    whiteIndex: 8,
    code: 'KeyP',
    keyLabel: 'P',
  },
  {
    midi: 76,
    note: 'E5',
    isBlack: false,
    whiteIndex: 9,
    code: 'Semicolon',
    keyLabel: ';',
  },
  {
    midi: 77,
    note: 'F5',
    isBlack: false,
    whiteIndex: 10,
    code: 'Quote',
    keyLabel: "'",
  },
  { midi: 78, note: 'F#5', isBlack: true, whiteIndex: 10 },
  { midi: 79, note: 'G5', isBlack: false, whiteIndex: 11 },
  { midi: 80, note: 'G#5', isBlack: true, whiteIndex: 11 },
  { midi: 81, note: 'A5', isBlack: false, whiteIndex: 12 },
];

export const WHITE_KEY_COUNT = PIANO_KEYS.filter((k) => !k.isBlack).length;

export const CODE_TO_MIDI: Record<string, number> = Object.fromEntries(
  PIANO_KEYS.filter((k) => k.code).map((k) => [k.code as string, k.midi]),
);

export function midiToNoteName(midi: number): string {
  const octave = Math.floor(midi / 12) - 1;
  const pitch = NOTE_NAMES[((midi % 12) + 12) % 12];
  return `${pitch}${octave}`;
}

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/** Normalized horizontal position (0..1) on the keyboard for visual ripples */
export function midiToNormalizedX(midi: number): number {
  const key = PIANO_KEYS.find((k) => k.midi === midi);
  if (!key) {
    return Math.min(0.95, Math.max(0.05, (midi - 58) / 26));
  }
  if (key.isBlack) {
    return (key.whiteIndex + 1) / WHITE_KEY_COUNT;
  }
  return (key.whiteIndex + 0.5) / WHITE_KEY_COUNT;
}

const CHORD_PATTERNS: { intervals: number[]; suffix: string }[] = [
  { intervals: [0, 4, 7, 11, 14], suffix: 'maj9' },
  { intervals: [0, 3, 7, 10, 14], suffix: 'm9' },
  { intervals: [0, 4, 7, 11], suffix: 'maj7' },
  { intervals: [0, 3, 7, 10], suffix: 'm7' },
  { intervals: [0, 4, 7, 10], suffix: '7' },
  { intervals: [0, 4, 7, 14], suffix: 'add9' },
  { intervals: [0, 3, 7, 14], suffix: 'm(add9)' },
  { intervals: [0, 4, 7, 9], suffix: '6' },
  { intervals: [0, 4, 7], suffix: 'maj' },
  { intervals: [0, 3, 7], suffix: 'm' },
  { intervals: [0, 2, 7], suffix: 'sus2' },
  { intervals: [0, 5, 7], suffix: 'sus4' },
  { intervals: [0, 3, 6], suffix: 'dim' },
  { intervals: [0, 4, 8], suffix: 'aug' },
  { intervals: [0, 7], suffix: '5' },
];

export function detectChord(midis: number[]): string | null {
  if (midis.length === 0) return null;
  const sorted = [...new Set(midis)].sort((a, b) => a - b);
  if (sorted.length === 1) {
    return midiToNoteName(sorted[0]);
  }

  const pitchClasses = [...new Set(sorted.map((m) => ((m % 12) + 12) % 12))];
  if (pitchClasses.length === 1) {
    return `${NOTE_NAMES[pitchClasses[0]]} oct`;
  }

  for (const root of pitchClasses) {
    const normalized = pitchClasses
      .map((pc) => (pc - root + 12) % 12)
      .sort((a, b) => a - b);

    for (const pattern of CHORD_PATTERNS) {
      const target = [...new Set(pattern.intervals.map((i) => i % 12))].sort(
        (a, b) => a - b,
      );
      if (
        target.length === normalized.length &&
        target.every((val, idx) => val === normalized[idx])
      ) {
        return `${NOTE_NAMES[root]}${pattern.suffix}`;
      }
    }
  }

  return sorted.slice(0, 3).map(midiToNoteName).join(' · ');
}

export const SONGS: Record<SongId, SongDef> = {
  indigo: {
    id: 'indigo',
    bpm: 96,
    recommendedVoice: 'felt',
    events: [
      { beat: 0, duration: 1.5, midi: 64, harmony: [45, 52], velocity: 0.72 },
      { beat: 1, duration: 1.5, midi: 69, velocity: 0.76 },
      { beat: 2, duration: 1.5, midi: 72, velocity: 0.8 },
      { beat: 3, duration: 1.8, midi: 71, velocity: 0.74 },
      { beat: 4, duration: 1.6, midi: 76, harmony: [53, 57], velocity: 0.84 },
      { beat: 5, duration: 1.5, midi: 72, velocity: 0.75 },
      { beat: 6, duration: 1.5, midi: 71, velocity: 0.74 },
      { beat: 7, duration: 1.8, midi: 69, velocity: 0.72 },
      { beat: 8, duration: 1.5, midi: 67, harmony: [48, 55], velocity: 0.76 },
      { beat: 9, duration: 1.5, midi: 72, velocity: 0.8 },
      { beat: 10, duration: 1.8, midi: 76, velocity: 0.85 },
      { beat: 11, duration: 1.6, midi: 74, harmony: [43, 50], velocity: 0.78 },
      { beat: 12, duration: 1.5, midi: 71, velocity: 0.74 },
      { beat: 13, duration: 1.5, midi: 67, velocity: 0.7 },
      {
        beat: 14,
        duration: 3.0,
        midi: 69,
        harmony: [45, 52, 60],
        velocity: 0.8,
      },
    ],
  },
  gymnopedie: {
    id: 'gymnopedie',
    bpm: 78,
    recommendedVoice: 'felt',
    events: [
      {
        beat: 0,
        duration: 1.4,
        midi: 78,
        harmony: [43, 59, 62],
        velocity: 0.74,
      },
      { beat: 1.2, duration: 1.4, midi: 81, velocity: 0.78 },
      { beat: 2.4, duration: 1.4, midi: 79, velocity: 0.74 },
      {
        beat: 3.6,
        duration: 1.6,
        midi: 78,
        harmony: [50, 57, 61],
        velocity: 0.76,
      },
      { beat: 4.8, duration: 1.4, midi: 73, velocity: 0.72 },
      { beat: 6.0, duration: 1.4, midi: 71, velocity: 0.7 },
      {
        beat: 7.2,
        duration: 1.5,
        midi: 73,
        harmony: [43, 59, 62],
        velocity: 0.74,
      },
      { beat: 8.4, duration: 2.0, midi: 74, velocity: 0.78 },
      {
        beat: 10.2,
        duration: 2.8,
        midi: 69,
        harmony: [50, 57, 61],
        velocity: 0.72,
      },
      {
        beat: 12.6,
        duration: 2.8,
        midi: 78,
        harmony: [43, 59, 62, 66],
        velocity: 0.76,
      },
    ],
  },
  elise: {
    id: 'elise',
    bpm: 132,
    recommendedVoice: 'felt',
    events: [
      { beat: 0, duration: 0.6, midi: 76, velocity: 0.76 },
      { beat: 0.6, duration: 0.6, midi: 75, velocity: 0.72 },
      { beat: 1.2, duration: 0.6, midi: 76, velocity: 0.76 },
      { beat: 1.8, duration: 0.6, midi: 75, velocity: 0.72 },
      { beat: 2.4, duration: 0.6, midi: 76, velocity: 0.78 },
      { beat: 3.0, duration: 0.6, midi: 71, velocity: 0.74 },
      { beat: 3.6, duration: 0.6, midi: 74, velocity: 0.76 },
      { beat: 4.2, duration: 0.6, midi: 72, velocity: 0.74 },
      { beat: 4.8, duration: 1.5, midi: 69, harmony: [45, 52], velocity: 0.8 },
      { beat: 6.0, duration: 0.6, midi: 60, velocity: 0.7 },
      { beat: 6.6, duration: 0.6, midi: 64, velocity: 0.74 },
      { beat: 7.2, duration: 0.6, midi: 69, velocity: 0.78 },
      { beat: 7.8, duration: 1.5, midi: 71, harmony: [40, 52], velocity: 0.8 },
      { beat: 9.0, duration: 0.6, midi: 64, velocity: 0.72 },
      { beat: 9.6, duration: 0.6, midi: 68, velocity: 0.75 },
      { beat: 10.2, duration: 0.6, midi: 71, velocity: 0.78 },
      {
        beat: 10.8,
        duration: 2.2,
        midi: 72,
        harmony: [45, 52],
        velocity: 0.82,
      },
    ],
  },
};

type ActiveVoice = {
  stop: (releaseTime?: number) => void;
  sustained: boolean;
};

function createReverbImpulse(
  ctx: AudioContext,
  duration = 1.6,
  decay = 2.6,
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      // One-pole lowpass noise for warm acoustic room reflections
      const white = Math.random() * 2 - 1;
      last = last * 0.68 + white * 0.32;
      data[i] = last * env * 0.65;
    }
  }
  return buffer;
}

export class PianoEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private activeVoices = new Map<number, ActiveVoice>();
  private voice: PianoVoice = 'felt';
  private sustain = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.2;

      const master = ctx.createGain();
      master.gain.value = 0.72;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.82;

      const dryGain = ctx.createGain();
      dryGain.gain.value = 0.88;

      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.26;

      const convolver = ctx.createConvolver();
      convolver.buffer = createReverbImpulse(ctx);

      dryGain.connect(compressor);
      wetGain.connect(convolver);
      convolver.connect(compressor);

      compressor.connect(master);
      master.connect(analyser);
      analyser.connect(ctx.destination);

      this.ctx = ctx;
      this.analyser = analyser;
      this.dryGain = dryGain;
      this.wetGain = wetGain;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  public setVoice(voice: PianoVoice) {
    this.voice = voice;
    if (this.wetGain && this.ctx) {
      const targetWet =
        voice === 'rhodes' ? 0.32 : voice === 'felt' ? 0.26 : 0.08;
      this.wetGain.gain.setTargetAtTime(targetWet, this.ctx.currentTime, 0.05);
    }
  }

  public setSustain(enabled: boolean) {
    this.sustain = enabled;
    if (!enabled) {
      for (const [midi, voice] of this.activeVoices.entries()) {
        if (voice.sustained) {
          voice.stop(0.24);
          this.activeVoices.delete(midi);
        }
      }
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public noteOn(midi: number, velocity = 0.8): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.dryGain || !this.wetGain) return;

    // Retrigger cleanly if already sounding
    const existing = this.activeVoices.get(midi);
    if (existing) {
      existing.stop(0.035);
      this.activeVoices.delete(midi);
    }

    const now = ctx.currentTime;
    const freq = midiToFrequency(midi);
    const vel = Math.min(1, Math.max(0.15, velocity));

    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, now);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';

    const oscs: OscillatorNode[] = [];
    const extraGains: GainNode[] = [];

    if (this.voice === 'felt') {
      // Warm acoustic felt piano: triangle fundamental + decaying 2nd & 3rd harmonics
      const osc1 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, now);
      osc2.detune.setValueAtTime(2.5, now);

      const osc3 = ctx.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 3, now);

      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.62, now);

      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.18, now);
      g2.gain.exponentialRampToValueAtTime(0.02, now + 0.9);

      const g3 = ctx.createGain();
      g3.gain.setValueAtTime(0.06, now);
      g3.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      filter.frequency.setValueAtTime(Math.min(freq * 5.2, 4200), now);
      filter.frequency.exponentialRampToValueAtTime(
        Math.min(freq * 1.9, 1300),
        now + 0.55,
      );
      filter.Q.value = 0.7;

      osc1.connect(g1).connect(filter);
      osc2.connect(g2).connect(filter);
      osc3.connect(g3).connect(filter);

      voiceGain.gain.linearRampToValueAtTime(0.36 * vel, now + 0.008);
      voiceGain.gain.exponentialRampToValueAtTime(0.0015, now + 2.6);

      oscs.push(osc1, osc2, osc3);
      extraGains.push(g1, g2, g3);
    } else if (this.voice === 'rhodes') {
      // Glassy electric piano: warm sine body + shimmering bell tine attack
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq, now);
      osc2.detune.setValueAtTime(5, now);

      const tine = ctx.createOscillator();
      tine.type = 'sine';
      tine.frequency.setValueAtTime(freq * 4, now);

      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.42, now);

      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.28, now);

      const gTine = ctx.createGain();
      gTine.gain.setValueAtTime(0.14 * vel, now);
      gTine.gain.exponentialRampToValueAtTime(0.0008, now + 0.24);

      filter.frequency.setValueAtTime(4600, now);
      filter.Q.value = 0.5;

      osc1.connect(g1).connect(filter);
      osc2.connect(g2).connect(filter);
      tine.connect(gTine).connect(filter);

      voiceGain.gain.linearRampToValueAtTime(0.34 * vel, now + 0.01);
      voiceGain.gain.exponentialRampToValueAtTime(0.0015, now + 3.1);

      oscs.push(osc1, osc2, tine);
      extraGains.push(g1, g2, gTine);
    } else {
      // Crisp 8-bit chiptune synth (Konami tribute)
      const osc1 = ctx.createOscillator();
      osc1.type = 'square';
      osc1.frequency.setValueAtTime(freq, now);

      const sub = ctx.createOscillator();
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(freq / 2, now);

      const g1 = ctx.createGain();
      g1.gain.setValueAtTime(0.22, now);

      const gSub = ctx.createGain();
      gSub.gain.setValueAtTime(0.26, now);

      filter.frequency.setValueAtTime(3000, now);
      filter.Q.value = 0.8;

      osc1.connect(g1).connect(filter);
      sub.connect(gSub).connect(filter);

      voiceGain.gain.linearRampToValueAtTime(0.26 * vel, now + 0.005);
      voiceGain.gain.exponentialRampToValueAtTime(0.002, now + 1.1);

      oscs.push(osc1, sub);
      extraGains.push(g1, gSub);
    }

    filter.connect(voiceGain);
    voiceGain.connect(this.dryGain);
    voiceGain.connect(this.wetGain);

    for (const osc of oscs) {
      osc.start(now);
    }

    let stopped = false;
    const stop = (releaseTime = 0.25) => {
      if (stopped || !this.ctx) return;
      stopped = true;
      const t = this.ctx.currentTime;
      try {
        voiceGain.gain.cancelScheduledValues(t);
        voiceGain.gain.setValueAtTime(
          Math.max(voiceGain.gain.value, 0.0001),
          t,
        );
        voiceGain.gain.exponentialRampToValueAtTime(0.0001, t + releaseTime);
        for (const osc of oscs) {
          osc.stop(t + releaseTime + 0.03);
        }
      } catch {
        // Ignore already-stopped nodes
      }
      window.setTimeout(
        () => {
          voiceGain.disconnect();
          filter.disconnect();
          for (const g of extraGains) g.disconnect();
        },
        (releaseTime + 0.08) * 1000,
      );
    };

    this.activeVoices.set(midi, { stop, sustained: false });
  }

  public noteOff(midi: number): void {
    const voice = this.activeVoices.get(midi);
    if (!voice) return;

    if (this.sustain) {
      voice.sustained = true;
      return;
    }

    voice.stop(this.voice === 'chiptune' ? 0.09 : 0.26);
    this.activeVoices.delete(midi);
  }

  public stopAll(): void {
    for (const voice of this.activeVoices.values()) {
      voice.stop(0.12);
    }
    this.activeVoices.clear();
  }

  public dispose(): void {
    this.stopAll();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.analyser = null;
      this.dryGain = null;
      this.wetGain = null;
    }
  }
}
