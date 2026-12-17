import { EVIDENCE_LEGEND_ORDER, EVIDENCE_SPECS } from '../../data/evidence';
import { EvidenceBadge } from './EvidenceBadge';

interface EvidenceLegendProps {
  id?: string;
  compact?: boolean;
}

export function EvidenceLegend({ id = 'evidence-legend', compact = false }: EvidenceLegendProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="surface-card rounded-2xl p-5 sm:p-7"
    >
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono-label text-xs uppercase text-[var(--accent)]">
            Verification Standard
          </p>
          <h3 id={`${id}-heading`} className="mt-1 text-lg font-bold sm:text-xl">
            Evidence Legend
          </h3>
        </div>
        <p className="text-sm text-[var(--text-secondary)] measure-prose">
          Every number and status carries an evidence label stating how it was measured or verified.
        </p>
      </div>

      <dl
        className={`grid gap-3 ${
          compact ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {EVIDENCE_LEGEND_ORDER.map((key) => {
          const spec = EVIDENCE_SPECS[key];
          return (
            <div
              key={spec.id}
              className="surface-subtle flex flex-col justify-between gap-2 rounded-xl p-3.5"
            >
              <dt className="flex items-center justify-between gap-2">
                <EvidenceBadge type={spec.id} compact />
              </dt>
              <dd className="m-0 text-xs leading-relaxed text-[var(--text-secondary)]">
                {spec.meaning}
              </dd>
              <dd className="m-0 pt-1 font-mono-label text-[11px] text-[var(--text-muted)]">
                Used for: {spec.usedFor}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
