import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { metrics, type MetricEntry } from '../../data/metrics';
import { Reveal } from '../animations/Reveal';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { SectionHeader } from '../ui/SectionHeader';

function MetricTile({ item }: { item: MetricEntry }) {
  return (
    <article className="surface-card flex flex-col justify-between rounded-2xl p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <EvidenceBadge type={item.evidence} compact />
          {item.secondaryEvidence ? <EvidenceBadge type={item.secondaryEvidence} compact /> : null}
        </div>

        <p className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.65rem]">
          {item.value}
        </p>
        <p className="mt-1 text-sm font-semibold text-[var(--accent)]">{item.label}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {item.context}
        </p>
        {item.secondaryContext ? (
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            {item.secondaryContext}
          </p>
        ) : null}
      </div>

      <div className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-3.5 text-xs">
        <p className="font-mono-label text-[11px] text-[var(--text-secondary)]">
          Scope: <span className="text-[var(--text-primary)]">{item.scopeLabel}</span>
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[var(--text-muted)]">{item.source}</span>
          {item.link ? (
            <Link
              to={item.link}
              className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
            >
              <span>{item.linkLabel ?? 'View case study'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ImpactSection() {
  const professionalMetrics = metrics.filter((m) => m.group === 'professional');
  const personalMetrics = metrics.filter((m) => m.group === 'personal');

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Evidence, Not Claims"
          title="Measured delivery and verified benchmarks"
          headingId="impact-heading"
          description="Professional delivery metrics and personal-project benchmarks are separated explicitly, each tagged with its exact evidence class and ownership scope."
          action={
            <a
              href="#evidence-legend"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 font-mono-label text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] no-underline"
            >
              Read Evidence Legend ↓
            </a>
          }
        />

        {/* Group A: Professional delivery (Cognizant) */}
        <Reveal>
          <div className="space-y-4">
            <div className="flex flex-col gap-1 border-l-2 border-[var(--accent)] pl-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono-label text-xs uppercase text-[var(--accent)]">
                  Group A · Professional Delivery (Cognizant)
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-[var(--text-primary)]">
                  Communications-domain &amp; IoT-domain outcomes
                </h3>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Team vs individual scope explicitly attributed
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {professionalMetrics.map((item) => (
                <MetricTile key={item.id} item={item} />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Group B: Personal project evidence (HealTriage-QA) */}
        <Reveal delay={0.05}>
          <div className="mt-14 space-y-4">
            <div className="flex flex-col gap-1 border-l-2 border-[var(--info-fg)] pl-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono-label text-xs uppercase text-[var(--info-fg)]">
                  Group B · Personal Project Evidence (HealTriage-QA)
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-[var(--text-primary)]">
                  Self-healing validation gates &amp; triage benchmarks
                </h3>
              </div>
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                Personal project. Results come from benchmarks I designed; they are not production
                results.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {personalMetrics.map((item) => (
                <MetricTile key={item.id} item={item} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
