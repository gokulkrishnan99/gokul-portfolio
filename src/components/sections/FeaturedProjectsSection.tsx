import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/config';
import { agenticPipelineProject, healTriageProject } from '../../data/projects';
import { Reveal } from '../animations/Reveal';
import { ActionButton } from '../ui/Button';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { SectionHeader } from '../ui/SectionHeader';

export function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="featured-projects-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Case Studies"
          title="Architecture, validation gates, and trade-offs"
          headingId="featured-projects-heading"
          description="Detailed engineering breakdowns covering problem constraints, validation design, measured outcomes, and explicit limitations."
          action={
            <ActionButton to="/projects" variant="secondary">
              <span>All Case Studies</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </ActionButton>
          }
        />

        <Reveal>
          <div className="grid gap-6 lg:grid-cols-2">
            {siteConfig.features.enterpriseCaseStudy ? (
              <article className="surface-subtle flex flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {agenticPipelineProject.badges.map((b) => (
                      <EvidenceBadge key={b} type={b} compact />
                    ))}
                  </div>
                  <p className="mt-4 font-mono-label text-[11px] uppercase text-[var(--accent)]">
                    {agenticPipelineProject.category}
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {agenticPipelineProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {agenticPipelineProject.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {agenticPipelineProject.stack.slice(0, 6).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-label text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                  <ActionButton to={agenticPipelineProject.route} variant="primary">
                    <span>Read Case Study</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </ActionButton>
                </div>
              </article>
            ) : null}

            <article className="surface-subtle flex flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <EvidenceBadge type="saved-page" compact />
                  <EvidenceBadge type="live-site" compact />
                  <EvidenceBadge type="mock-llm" compact />
                </div>
                <p className="mt-4 font-mono-label text-[11px] uppercase text-[var(--info-fg)]">
                  {healTriageProject.category}
                </p>
                <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {healTriageProject.shortTitle}: AI-Assisted Test Failure Triage
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {healTriageProject.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {healTriageProject.stack.slice(0, 6).map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-label text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                <ActionButton to={healTriageProject.route} variant="primary">
                  <span>Read Case Study</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
                <ActionButton href={healTriageProject.repositoryUrl} external variant="ghost">
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
              </div>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
