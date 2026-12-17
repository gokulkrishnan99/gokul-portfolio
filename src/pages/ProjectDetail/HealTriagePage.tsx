import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { ActionButton } from '../../components/ui/Button';
import { CaseStudyToc, type TocItem } from '../../components/ui/CaseStudyToc';
import { HealTriageDiagram } from '../../components/ui/ConceptualDiagrams';
import { EvidenceBadge } from '../../components/ui/EvidenceBadge';
import { EvidenceLegend } from '../../components/ui/EvidenceLegend';
import { SixCheckRow } from '../../components/ui/SixCheckRow';
import { healTriageProject } from '../../data/projects';

const TOC_ITEMS: TocItem[] = [
  { id: 'problem', label: '1. Problem' },
  { id: 'challenge', label: '2. Engineering challenge' },
  { id: 'solution', label: '3. Proposed solution' },
  { id: 'architecture', label: '4. System architecture' },
  { id: 'validation', label: '5. Validation strategy' },
  { id: 'results', label: '6. Experimental results' },
  { id: 'limitations', label: '7. Limitations' },
  { id: 'lessons', label: '8. Lessons learned' },
  { id: 'stack', label: '9. Technology stack' },
  { id: 'repository', label: '10. Repository' },
];

export function HealTriagePage() {
  const p = healTriageProject;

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
          <p className="mt-4 font-mono-label text-xs uppercase text-[var(--info-fg)]">
            {p.category}
          </p>
          <h1 className="fluid-page-title mt-2">{p.title}</h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
            {p.summary}
          </p>

          <aside
            aria-label="Development honesty statement"
            className="mt-6 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-tint)] p-5"
          >
            <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">
              Engineering Honesty Note
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)] measure-prose">
              {p.honestyStatement}
            </p>
          </aside>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <CaseStudyToc items={TOC_ITEMS} />

          <article className="space-y-12 lg:col-span-8 xl:col-span-9">
            <section id="problem" className="space-y-3">
              <h2 className="text-2xl font-bold">1. Problem</h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.problem}
              </p>
            </section>

            <section id="challenge" className="space-y-3">
              <h2 className="text-2xl font-bold">2. Engineering challenge</h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.engineeringChallenge}
              </p>
            </section>

            <section id="solution" className="space-y-3">
              <h2 className="text-2xl font-bold">3. Proposed solution</h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.proposedSolution}
              </p>
            </section>

            <section id="architecture" className="space-y-5">
              <h2 className="text-2xl font-bold">4. System architecture</h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.systemArchitecture.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--info-fg)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <HealTriageDiagram />
            </section>

            <section id="validation" className="space-y-5">
              <h2 className="text-2xl font-bold">5. Validation strategy</h2>
              <div className="surface-card rounded-2xl p-5 sm:p-6">
                <p className="text-sm font-semibold text-[var(--text-primary)] measure-prose">
                  {p.validationPrinciple}
                </p>
              </div>
              <SixCheckRow />
            </section>

            <section id="results" className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold">6. Experimental results</h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  Personal project. Every row is tagged with the exact benchmark or validation
                  method used.
                </p>
              </div>

              <div className="surface-card overflow-x-auto rounded-2xl">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                      <th className="px-4 py-3 font-mono-label text-xs uppercase text-[var(--text-muted)]">
                        Result
                      </th>
                      <th className="px-4 py-3 font-mono-label text-xs uppercase text-[var(--text-muted)]">
                        Evidence
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {p.resultsTable.map((row) => (
                      <tr key={row.result}>
                        <td className="px-4 py-3.5 align-top">
                          <p className="font-semibold text-[var(--text-primary)]">{row.result}</p>
                          <p className="mt-1 text-xs text-[var(--text-secondary)]">{row.detail}</p>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <div className="flex flex-wrap gap-1.5">
                            {row.evidence.map((ev) => (
                              <EvidenceBadge key={ev} type={ev} compact />
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="surface-subtle rounded-xl p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">Live-site abstention detail:</strong>{' '}
                {p.liveSiteLimitation}
              </div>
            </section>

            <section id="limitations" className="space-y-3">
              <h2 className="text-2xl font-bold">7. Limitations</h2>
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

            <section id="lessons" className="space-y-3">
              <h2 className="text-2xl font-bold">8. Lessons learned</h2>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)] measure-prose">
                {p.lessonsLearned.map((item) => (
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
              <h2 className="text-2xl font-bold">9. Technology stack</h2>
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

            <section id="repository" className="surface-card rounded-2xl p-6">
              <h2 className="text-xl font-bold">10. Repository</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)] measure-prose">
                Inspect the Python implementation, Playwright validation gates, FastAPI service,
                read-only MCP server, and CI configuration on GitHub.
              </p>
              <div className="mt-4">
                <ActionButton href={p.repositoryUrl} external variant="primary">
                  <span>View HealTriage-QA on GitHub</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
              </div>
            </section>

            <EvidenceLegend id="evidence-legend" compact />
          </article>
        </div>
      </div>
    </div>
  );
}
