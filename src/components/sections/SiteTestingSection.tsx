import { CheckCircle2, FileCode } from 'lucide-react';
import { siteConfig } from '../../data/config';
import { siteTestingChecks } from '../../data/testing';
import { Reveal } from '../animations/Reveal';
import { EvidenceLegend } from '../ui/EvidenceLegend';
import { SectionHeader } from '../ui/SectionHeader';

export function SiteTestingSection() {
  return (
    <section
      id="site-testing"
      aria-labelledby="site-testing-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div>
          <SectionHeader
            eyebrow="SDET Self-Verification"
            title="How this site is tested"
            headingId="site-testing-heading"
            description="Every claim about quality applies to this portfolio itself. Listed below are the exact checks configured and run in this repository."
          />

          <Reveal>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {siteTestingChecks.map((check) => (
                <article
                  key={check.id}
                  className="surface-subtle flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[var(--pass-fg)]"
                        aria-hidden="true"
                      />
                      <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                        {check.scope}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                      {check.tool}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {check.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="surface-subtle mt-5 flex flex-wrap items-center gap-4 rounded-xl px-4 py-3 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                <FileCode className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                Repository verification artifacts:
              </span>
              <code className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-label text-[11px] text-[var(--text-primary)]">
                {siteConfig.repoFiles.workflowPath}
              </code>
              <code className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-label text-[11px] text-[var(--text-primary)]">
                {siteConfig.repoFiles.testReportPath}
              </code>
            </div>
          </Reveal>
        </div>

        <EvidenceLegend id="evidence-legend" />
      </div>
    </section>
  );
}
