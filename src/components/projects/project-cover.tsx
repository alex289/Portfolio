import { cn } from 'cn';

// Paper and motif, picked by the position in the list so neighbors differ.
const covers = [
  [
    'from-[#2f2e6b] to-[#4a4aa8] text-indigo-50',
    'rounded-full border-indigo-300/25 ring-indigo-200/15',
  ],
  [
    'from-[#ffd9a8] to-[#f3b48f] text-orange-950',
    'rotate-30 rounded-[15%] border-orange-800/15 ring-orange-900/10',
  ],
  [
    'from-[#d8efe6] to-[#b9ddd2] text-emerald-950',
    'rounded-t-full -rotate-30 border-emerald-800/15 ring-emerald-700/10',
  ],
  [
    'from-[#dfe0fb] to-[#bfc0f2] text-indigo-950',
    'rotate-45 border-indigo-700/15 ring-indigo-600/10',
  ],
  [
    'from-[#1e3a44] to-[#2e6670] text-teal-50',
    'rounded-full border-teal-200/20 ring-teal-100/10',
  ],
  [
    'from-[#fff1d6] to-[#ffdf9e] text-amber-950',
    'rounded-b-full rotate-12 border-amber-700/15 ring-amber-700/10',
  ],
];

const pick = (index: number) => covers[index % covers.length];

export function ProjectCover({ name, index }: { name: string; index: number }) {
  const [paper, motif] = pick(index);
  return (
    <div
      className={cn(
        'relative flex aspect-2/1 items-end overflow-hidden bg-linear-to-br p-5',
        paper,
      )}>
      <div
        aria-hidden
        className={cn(
          'absolute -top-1/3 -right-[12%] aspect-square w-3/5 border-24 ring-20 transition-transform duration-500 ease-out motion-safe:group-hover:scale-110',
          motif,
        )}
      />
      <h3 className="relative text-xl leading-tight font-semibold tracking-[-0.02em] wrap-anywhere">
        {name}
      </h3>
    </div>
  );
}

export function ProjectTile({ name, index }: { name: string; index: number }) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-lg bg-linear-to-br text-sm font-semibold uppercase shadow-block',
        pick(index)[0],
      )}>
      {name[0]}
    </span>
  );
}
