export const NOTES = [
  { name: 'C', frequency: 523.25, black: false },
  { name: 'C#', frequency: 554.37, black: true },
  { name: 'D', frequency: 587.33, black: false },
  { name: 'D#', frequency: 622.25, black: true },
  { name: 'E', frequency: 659.25, black: false },
  { name: 'F', frequency: 698.46, black: false },
  { name: 'F#', frequency: 739.99, black: true },
  { name: 'G', frequency: 783.99, black: false },
  { name: 'G#', frequency: 830.61, black: true },
  { name: 'A', frequency: 880.0, black: false },
  { name: 'A#', frequency: 932.33, black: true },
  { name: 'B', frequency: 987.77, black: false },
] as const;

export type NoteName = (typeof NOTES)[number]['name'];

/** Opening of Für Elise, octave ignored. */
export const FUR_ELISE: NoteName[] = [
  'E',
  'D#',
  'E',
  'D#',
  'E',
  'B',
  'D',
  'C',
  'A',
];

let context: AudioContext | null = null;

function getContext() {
  context ??= new AudioContext();
  return context;
}

export function playFrequency(frequency: number, startIn = 0, duration = 0.35) {
  const ctx = getContext();
  const start = ctx.currentTime + startIn;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = 'triangle';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.2, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

export function playNote(name: NoteName, startIn = 0) {
  const note = NOTES.find((n) => n.name === name);
  if (note) playFrequency(note.frequency, startIn);
}

/** Plays Für Elise with the B and A dropped an octave, like the real thing. */
export function playFurElise() {
  FUR_ELISE.forEach((name, index) => {
    const note = NOTES.find((n) => n.name === name);
    if (!note) return;
    const lower = index >= 5 && (name === 'B' || name === 'A');
    playFrequency(lower ? note.frequency / 2 : note.frequency, index * 0.22);
  });
}
