import { cn } from 'cn';

const wall = {
  indigo: 'fill-[#7374d8] dark:fill-[#3c3b7c]',
  lilac: 'fill-[#b4b5ee] dark:fill-[#4d4c8f]',
  cream: 'fill-[#fff6e9] dark:fill-[#5a589f]',
};
const roof = {
  coral: 'fill-[#e58a6b] dark:fill-[#a35f5c]',
  night: 'fill-[#4a4aa8] dark:fill-[#1f1e49]',
};

// One window per pitch class, C to B from left to right: [x, y].
const windows = [
  [436, 246],
  [462, 246],
  [512, 184],
  [512, 214],
  [512, 244],
  [571, 232],
  [600, 232],
  [651, 252],
  [676, 252],
  [728, 166],
  [728, 198],
  [728, 230],
];

function Tree({ x, size }: { x: number; size: number }) {
  return (
    <g className="fill-[#5f9b8c] dark:fill-[#1f3f4d]">
      <rect x={x - 1.5} y={300 - size * 1.6} width="3" height={size * 1.6} />
      <circle cx={x} cy={300 - size * 1.8} r={size} />
    </g>
  );
}

export function Village({ lit }: { lit: Set<number> }) {
  return (
    <svg
      viewBox="0 0 800 300"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden
      className="size-full">
      <defs>
        <linearGradient id="village-sky" x2="0" y2="1">
          <stop className="[stop-color:#d6d8f8] dark:[stop-color:#0f0f26]" />
          <stop
            offset="1"
            className="[stop-color:#fff0dc] dark:[stop-color:#3a376f]"
          />
        </linearGradient>
        <radialGradient id="village-glow">
          <stop stopColor="#ffcb6b" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffcb6b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path fill="url(#village-sky)" d="M-800 0H800v300H-800z" />

      <circle cx="622" cy="92" r="30" fill="#ffc678" className="dark:hidden" />
      <g fill="#f4f1ff" className="hidden dark:block">
        <path d="M632 62a30 30 0 1 0 18 46 33 33 0 0 1-18-46Z" />
        <circle cx="318" cy="58" r="1.4" />
        <circle cx="404" cy="32" r="1.8" />
        <circle cx="468" cy="96" r="1.4" />
        <circle cx="540" cy="44" r="1.6" />
        <circle cx="706" cy="34" r="1.4" />
        <circle cx="768" cy="84" r="1.8" />
        <circle cx="250" cy="24" r="1.4" />
      </g>
      <g fill="#fff" className="opacity-70 dark:opacity-8">
        <path d="M468 82a7 7 0 0 1 7-7h12a10 10 0 0 1 19 0h11a7 7 0 0 1 0 14h-42a7 7 0 0 1-7-7Z" />
        <path d="M384 56a5 5 0 0 1 5-5h9a7 7 0 0 1 13 0h8a5 5 0 0 1 0 10h-30a5 5 0 0 1-5-5Z" />
      </g>

      <path
        className="fill-[#c3c4f1] dark:fill-[#2b2a5b]"
        d="M-800 300V262Q-300 200 60 252T430 210 800 190V300Z"
      />
      <path
        className="fill-[#a9abe8] dark:fill-[#222149]"
        d="M-800 300V282Q-200 250 160 280T560 244 800 250V300Z"
      />

      <Tree x={398} size={13} />
      <Tree x={376} size={9} />

      <g className={wall.lilac}>
        <path d="M424 230h64v70h-64z" />
      </g>
      <path className={roof.coral} d="M456 200l40 32h-80z" />
      <path className={roof.night} d="M449 300v-20a7 7 0 0 1 14 0v20z" />

      <path className={wall.indigo} d="M498 172a4 4 0 0 1 4-4h38v132h-42z" />
      <path className={roof.night} d="M494 164h50v7h-50z" />

      <path className={wall.cream} d="M556 216h76v84h-76z" />
      <path className={roof.night} d="M594 178l48 40h-96z" />
      <path className={roof.coral} d="M585 300v-26a9 9 0 0 1 18 0v26z" />

      <path
        className={wall.indigo}
        d="M640 300v-46a29 29 0 0 1 29-29h1a29 29 0 0 1 29 29v46z"
      />
      <path className={roof.coral} d="M662 300v-18a7 7 0 0 1 14 0v18z" />

      <path className={wall.lilac} d="M710 150h52v150h-52z" />
      <path className={roof.coral} d="M706 142h60v9h-60z" />
      <path className={roof.night} d="M727 300v-26a9 9 0 0 1 18 0v26z" />

      <Tree x={782} size={14} />

      {windows.map(([x, y], pitch) => (
        <g key={pitch} data-lit={lit.has(pitch)} className="group">
          <circle
            cx={x + 7}
            cy={y + 9}
            r="26"
            fill="url(#village-glow)"
            className="opacity-0 transition-opacity duration-700 group-data-[lit=true]:opacity-100 group-data-[lit=true]:duration-75"
          />
          <rect
            x={x}
            y={y}
            width="14"
            height="18"
            rx="3"
            className={cn(
              'fill-[#3f3f8f] transition-[fill] duration-700 dark:group-data-[lit=false]:fill-[#15142f]',
              'group-data-[lit=true]:fill-[#ffd98a] group-data-[lit=true]:duration-75',
            )}
          />
        </g>
      ))}
    </svg>
  );
}
