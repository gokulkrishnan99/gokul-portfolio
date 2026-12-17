export interface TocItem {
  id: string;
  label: string;
}

interface CaseStudyTocProps {
  items: TocItem[];
  title?: string;
}

export function CaseStudyToc({ items, title = 'On this page' }: CaseStudyTocProps) {
  return (
    <>
      {/* Mobile compact jump links */}
      <nav
        aria-label="Case study sections"
        className="surface-subtle mb-6 rounded-2xl p-4 lg:hidden"
      >
        <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">{title}</p>
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="inline-flex min-h-[34px] items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] no-underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop sticky sidebar */}
      <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
        <nav
          aria-label="Case study table of contents"
          className="surface-card sticky top-24 rounded-2xl p-5"
        >
          <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">{title}</p>
          <ol className="mt-3 space-y-1">
            {items.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex min-h-[36px] items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] no-underline"
                >
                  <span className="font-mono-label text-[10px] text-[var(--text-muted)]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </aside>
    </>
  );
}
