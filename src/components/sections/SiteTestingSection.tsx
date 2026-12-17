import { ArrowUpRight, CheckCircle2, FileCode } from 'lucide-react';
import { siteConfig } from '../../data/config';
import { siteTestingChecks } from '../../data/testing';
import { Reveal } from '../animations/Reveal';
import { EvidenceLegend } from '../ui/EvidenceLegend';
import { SectionHeader } from '../ui/SectionHeader';

export function SiteTestingSection() {
  const workflowHref = `${siteConfig.repoUrl}/blob/main/${siteConfig.repoFiles.workflowPath}`;
  const testReportHref = `${siteConfig.repoUrl}/blob/main/${siteConfig.repoFiles.testReportPath}`;
  const actionsHref = `${siteConfig.repoUrl}/actions/workflows/ci.yml`;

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
            action={
              <a
                href={actionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 font-mono-label text-xs uppercase no-underline transition-colors hover:opacity-90"
                style={{
                  color: 'var(--pass-fg)',
                  backgroundColor: 'var(--pass-bg)',
                  borderColor: 'var(--pass-border)',
                }}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>CI: Portfolio Quality Gate passing</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            }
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
              <a
                href={workflowHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-label text-[11px] text-[var(--accent)] hover:underline no-underline"
              >
                <span>{siteConfig.repoFiles.workflowPath}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={testReportHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-[var(--bg-elevated)] px-2.5 py-1 font-mono-label text-[11px] text-[var(--accent)] hover:underline no-underline"
              >
                <span>{siteConfig.repoFiles.testReportPath}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <EvidenceLegend id="evidence-legend" />
      </div>
    </section>
  );
}
