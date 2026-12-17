import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  action?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  headingId,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="font-mono-label text-xs uppercase text-[var(--accent)]">{eyebrow}</p>
        <h2 id={headingId} className="fluid-section-title mt-2">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-base text-[var(--text-secondary)] measure-prose">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
