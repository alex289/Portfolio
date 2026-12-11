import type { Project } from '@/lib/github';

export function LanguageDot({ language }: { language: Project['language'] }) {
  if (!language.name) return null;

  return (
    <span className="flex items-center gap-1.5">
      <span
        aria-hidden="true"
        className="size-2 rounded-full bg-muted-foreground"
        style={language.color ? { backgroundColor: language.color } : undefined}
      />
      {language.name}
    </span>
  );
}
