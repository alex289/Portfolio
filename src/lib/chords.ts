const qualities: Record<string, string> = {
  '0,4,7': '',
  '0,3,7': 'm',
  '0,3,6': 'dim',
  '0,4,8': 'aug',
  '0,2,7': 'sus2',
  '0,5,7': 'sus4',
  '0,4,7,10': '7',
  '0,4,7,11': 'maj7',
  '0,3,7,10': 'm7',
  '0,3,7,11': 'm(maj7)',
  '0,3,6,10': 'm7b5',
  '0,3,6,9': 'dim7',
  '0,4,7,9': '6',
  '0,3,7,9': 'm6',
  '0,2,4,7': 'add9',
};

export const noteNames = [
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
];

export type Chord = { name: string; pitches: number[] };

// Same approach as piano-esp-mqtt: reduce the notes to pitch classes and match
// interval templates. The bass note is tried as the root first, because it
// decides between chords like C6 and Am7.
export function findChord(notes: number[]): Chord | undefined {
  const pitches = [
    ...new Set(notes.toSorted((a, b) => a - b).map((note) => note % 12)),
  ];

  for (const root of pitches) {
    const intervals = pitches
      .map((pitch) => (pitch - root + 12) % 12)
      .sort((a, b) => a - b);
    const quality = qualities[intervals.join()];
    if (quality !== undefined) {
      return { name: noteNames[root] + quality, pitches };
    }
  }
}
