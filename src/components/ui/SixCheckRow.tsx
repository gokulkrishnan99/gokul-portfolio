import { Check } from 'lucide-react';
import { SIX_VALIDATION_CHECKS } from '../../data/projects';

interface SixCheckRowProps {
  compact?: boolean;
  className?: string;
}

export function SixCheckRow({ compact = false, className = '' }: SixCheckRowProps) {
  return (
    <ol
      aria-label="Six deterministic browser validation checks"
      className={`grid gap-2.5 ${
        compact ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      } ${className}`}
    >
      {SIX_VALIDATION_CHECKS.map((check) => (
        <li key={check.id} className="surface-subtle flex items-start gap-2.5 rounded-xl p-3">
          <span
            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border"
            style={{
              color: 'var(--pass-fg)',
              backgroundColor: 'var(--pass-bg)',
              borderColor: 'var(--pass-border)',
            }}
            aria-hidden="true"
          >
            <Check className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="font-mono-label text-[11px] text-[var(--text-muted)]">
              GATE 0{check.index}
            </p>
            <p className="text-sm font-semibold text-[var(--text-primary)]">{check.label}</p>
            {!compact ? (
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {check.detail}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
