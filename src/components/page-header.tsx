import type { ReactNode } from 'react';

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="pt-20 pb-12 sm:pt-24 sm:pb-14">
      <p className="mb-4 font-mono text-[13px] text-muted-foreground">
        {eyebrow}
      </p>
      <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-[52px]">
        {title}
      </h1>
      {children && (
        <div className="mt-5 max-w-xl text-lg text-secondary-foreground/80">
          {children}
        </div>
      )}
    </header>
  );
}
