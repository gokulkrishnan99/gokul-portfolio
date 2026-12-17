import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ActionButton } from '../../components/ui/Button';
import { EvidenceBadge } from '../../components/ui/EvidenceBadge';
import { EvidenceLegend } from '../../components/ui/EvidenceLegend';
import { siteConfig } from '../../data/config';
import { agenticPipelineProject, healTriageProject } from '../../data/projects';

export function ProjectsPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="font-mono-label text-xs uppercase text-[var(--accent)]">
            Engineering Case Studies
          </p>
          <h1 className="fluid-page-title mt-3">
            Systems designed around verification, not blind generation.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
            Two in-depth case studies: one sanitized professional automation pipeline built within a
            Cognizant delivery framework, and one open-source personal framework testing the limits
            of AI-assisted test maintenance.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          {siteConfig.features.enterpriseCaseStudy ? (
            <article className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {agenticPipelineProject.badges.map((b) => (
                    <EvidenceBadge key={b} type={b} compact />
                  ))}
                </div>
                <p className="mt-4 font-mono-label text-[11px] uppercase text-[var(--accent)]">
                  {agenticPipelineProject.category}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
                  {agenticPipelineProject.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {agenticPipelineProject.subtitle}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {agenticPipelineProject.summary}
                </p>

                <div className="surface-subtle mt-5 rounded-xl p-4 text-xs">
                  <p className="font-mono-label text-[11px] uppercase text-[var(--text-muted)]">
                    Attribution &amp; Privacy Boundary
                  </p>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    Framework: Cognizant team · Four-agent pipeline: built independently by me ·
                    Validated on WireMock stubs · Zero client code sent to LLMs.
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {agenticPipelineProject.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-label text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                <ActionButton to={agenticPipelineProject.route} variant="primary">
                  <span>Open Professional Case Study</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
              </div>
            </article>
          ) : null}

          <article className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {healTriageProject.badges.map((b) => (
                  <EvidenceBadge key={b} type={b} compact />
                ))}
              </div>
              <p className="mt-4 font-mono-label text-[11px] uppercase text-[var(--info-fg)]">
                {healTriageProject.category}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
                {healTriageProject.shortTitle}
              </h2>
              <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                AI-Assisted Test Failure Triage and Self-Healing Framework
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {healTriageProject.summary}
              </p>

              <div className="surface-subtle mt-5 rounded-xl p-4 text-xs">
                <p className="font-mono-label text-[11px] uppercase text-[var(--text-muted)]">
                  Benchmark Scope
                </p>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Personal project. 86.7% repair on 120 saved-page breakages with zero wrong fixes;
                  110/110 wrong mock-LLM suggestions blocked by six browser validation checks.
                </p>
              </div>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {healTriageProject.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-label text-[11px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
              <ActionButton to={healTriageProject.route} variant="primary">
                <span>Open HealTriage-QA Case Study</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </ActionButton>
              <ActionButton href={healTriageProject.repositoryUrl} external variant="secondary">
                <span>GitHub Repository</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </ActionButton>
            </div>
          </article>
        </div>

        <EvidenceLegend id="evidence-legend" />
      </div>
    </div>
  );
}
