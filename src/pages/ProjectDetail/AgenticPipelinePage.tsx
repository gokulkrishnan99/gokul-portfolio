import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';
import { CaseStudyToc, type TocItem } from '../../components/ui/CaseStudyToc';
import { AgenticPipelineDiagram } from '../../components/ui/ConceptualDiagrams';
import { EvidenceBadge } from '../../components/ui/EvidenceBadge';
import { EvidenceLegend } from '../../components/ui/EvidenceLegend';
import { VerdictPill } from '../../components/ui/VerdictPill';
import { agenticPipelineProject } from '../../data/projects';

const TOC_ITEMS: TocItem[] = [
  { id: 'problem', label: 'Problem' },
  { id: 'challenge', label: 'Engineering challenge' },
  { id: 'approach', label: 'Approach' },
  { id: 'pipeline', label: 'Pipeline overview' },
  { id: 'decisions', label: 'Key design decisions' },
  { id: 'results', label: 'Results' },
  { id: 'limitations', label: 'Limitations' },
  { id: 'learned', label: 'What I learned' },
  { id: 'stack', label: 'Stack' },
];

export function AgenticPipelinePage() {
  const p = agenticPipelineProject;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            to="/projects"
            className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] no-underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>
        </div>

        <header className="border-b border-[var(--border-subtle)] pb-8">
          <div className="flex flex-wrap items-center gap-2">
            {p.badges.map((b) => (
              <EvidenceBadge key={b} type={b} />
            ))}
          </div>
          <p className="mt-4 font-mono-label text-xs uppercase text-[var(--accent)]">
            {p.category}
          </p>
          <h1 className="fluid-page-title mt-2">{p.title}</h1>
          <p className="mt-3 text-lg text-[var(--text-secondary)] measure-prose">{p.subtitle}</p>

          <aside
            aria-label="Attribution and sanitization notice"
            className="mt-6 rounded-2xl border border-[var(--info-border)] bg-[var(--info-bg)] p-5"
          >
            <p className="font-mono-label text-[11px] uppercase text-[var(--info-fg)]">
              Attribution &amp; Scope Notice
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)] measure-prose">
              {p.framingParagraph}
            </p>
          </aside>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <CaseStudyToc items={TOC_ITEMS} />

          <article className="space-y-12 lg:col-span-8 xl:col-span-9">
            <section id="problem" className="space-y-3">
              <h2 className="text-2xl font-bold">Problem</h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.problem}
              </p>
            </section>

            <section id="challenge" className="space-y-3">
              <h2 className="text-2xl font-bold">Engineering challenge</h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.engineeringChallenge}
              </p>
            </section>

            <section id="approach" className="space-y-3">
              <h2 className="text-2xl font-bold">Approach</h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.approach}
              </p>
            </section>

            <section id="pipeline" className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-bold">Pipeline overview</h2>
                <EvidenceBadge type="in-progress" compact />
              </div>

              <div className="surface-card rounded-2xl p-5 sm:p-6">
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  Generator Agent (Built &amp; in use)
                </h3>
                <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {p.generatorFlow.map((step, i) => (
                    <li
                      key={step}
                      className="surface-subtle flex items-start gap-2.5 rounded-xl p-3 text-sm"
                    >
                      <span className="font-mono-label text-xs font-semibold text-[var(--accent)]">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[var(--text-primary)]">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Four-Agent Sequenced Pipeline (Built single-handedly)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] measure-prose">
                  Four specialized agents form a sequenced pipeline toward a semi-autonomous,
                  agent-driven QA automation framework.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {p.agents.map((agent) => (
                    <div
                      key={agent.order}
                      className="surface-card flex flex-col justify-between rounded-2xl p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-label text-xs text-[var(--text-muted)]">
                            AGENT 0{agent.order}
                          </span>
                          <VerdictPill
                            label={agent.statusLabel}
                            tone={agent.status === 'built' ? 'pass' : 'warn'}
                          />
                        </div>
                        <h4 className="mt-2.5 text-base font-bold text-[var(--text-primary)]">
                          {agent.name}
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {agent.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <AgenticPipelineDiagram />
            </section>

            <section id="decisions" className="space-y-4">
              <h2 className="text-2xl font-bold">Key design decisions</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {p.keyDesignDecisions.map((item) => (
                  <div key={item.title} className="surface-card rounded-2xl p-5">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="results" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-bold">Results</h2>
                <EvidenceBadge type="client-delivered" compact />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {p.results.map((r) => (
                  <div key={r.label} className="surface-card rounded-2xl p-5">
                    <EvidenceBadge type={r.evidence} compact />
                    <p className="mt-3 text-2xl font-bold text-[var(--text-primary)]">{r.value}</p>
                    <p className="mt-1 text-sm font-semibold text-[var(--accent)]">{r.label}</p>
                    <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{r.comparison}</p>
                  </div>
                ))}
              </div>

              <p className="surface-subtle rounded-xl p-4 text-xs font-medium text-[var(--text-secondary)]">
                {p.resultsNote}
              </p>
            </section>

            <section id="limitations" className="space-y-3">
              <h2 className="text-2xl font-bold">Limitations</h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.limitations.map((lim) => (
                  <li key={lim} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--warn-fg)]"
                      aria-hidden="true"
                    />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="learned" className="space-y-3">
              <h2 className="text-2xl font-bold">What I learned</h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.whatILearned.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="stack" className="space-y-3">
              <h2 className="text-2xl font-bold">Stack</h2>
              <ul className="flex flex-wrap gap-2">
                {p.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-mono-label text-xs text-[var(--text-primary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <EvidenceLegend id="evidence-legend" compact />
          </article>
        </div>
      </div>
    </div>
  );
}
