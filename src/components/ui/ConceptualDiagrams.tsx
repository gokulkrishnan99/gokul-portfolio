export function AgenticPipelineDiagram() {
  return (
    <figure className="surface-card rounded-2xl p-5 sm:p-6">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <span className="font-mono-label text-[11px] uppercase text-[var(--accent)]">
          Conceptual Diagram
        </span>
        <span className="text-xs text-[var(--text-muted)]">
          Conceptual diagram: simplified from the workflow described above, not an architecture
          drawing
        </span>
      </figcaption>

      <div className="space-y-6">
        <div>
          <p className="mb-2.5 font-mono-label text-[11px] uppercase text-[var(--text-secondary)]">
            Generator Agent Flow (Built &amp; in use)
          </p>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {[
              ['01', 'Jira Epic CLI', 'Single terminal command'],
              ['02', 'Parse & Guidelines', 'Markdown specs only'],
              ['03', 'LLM CLI Codegen', 'Claude / Copilot CLI'],
              ['04', 'Architecture Check', 'Framework validation'],
              ['05', 'WireMock Execution', 'No client code to LLM'],
              ['06', 'Allure Report', 'Executed E2E output'],
            ].map(([step, title, sub]) => (
              <div
                key={step}
                className="surface-subtle flex flex-col justify-between rounded-xl p-3"
              >
                <span className="font-mono-label text-[10px] text-[var(--accent)]">
                  STEP {step}
                </span>
                <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">{title}</p>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-5">
          <p className="mb-2.5 font-mono-label text-[11px] uppercase text-[var(--text-secondary)]">
            Four-Agent Sequenced Pipeline
          </p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['01', 'Code Generator', 'Built & in use', true],
              ['02', 'Code Reviewer', 'In progress', false],
              ['03', 'Code Distribution', 'In progress', false],
              ['04', 'GitHub Agent', 'In progress', false],
            ].map(([idx, name, status, isBuilt]) => (
              <div
                key={String(idx)}
                className="rounded-xl border p-3.5"
                style={{
                  borderColor: isBuilt ? 'var(--pass-border)' : 'var(--warn-border)',
                  backgroundColor: isBuilt ? 'var(--pass-bg)' : 'var(--warn-bg)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-[10px] text-[var(--text-muted)]">
                    AGENT {idx}
                  </span>
                  <span
                    className="font-mono-label text-[10px] uppercase"
                    style={{ color: isBuilt ? 'var(--pass-fg)' : 'var(--warn-fg)' }}
                  >
                    {status}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

export function HealTriageDiagram() {
  return (
    <figure className="surface-card rounded-2xl p-5 sm:p-6">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <span className="font-mono-label text-[11px] uppercase text-[var(--info-fg)]">
          Conceptual Diagram
        </span>
        <span className="text-xs text-[var(--text-muted)]">
          Conceptual diagram: simplified from HealTriage-QA capabilities
        </span>
      </figcaption>

      <div className="grid gap-3 md:grid-cols-4">
        <div className="surface-subtle rounded-xl p-3.5">
          <p className="font-mono-label text-[10px] uppercase text-[var(--text-muted)]">01 Input</p>
          <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
            Test Failure &amp; Change Signals
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
            Stack traces, DOM snapshots, diff metadata, user stories.
          </p>
        </div>

        <div className="surface-subtle rounded-xl p-3.5">
          <p className="font-mono-label text-[10px] uppercase text-[var(--text-muted)]">
            02 Triage &amp; Proposal
          </p>
          <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
            Rules-First + AI Proposal
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
            7-category classifier, locator candidates, risk-based selection.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-tint)] p-3.5">
          <p className="font-mono-label text-[10px] uppercase text-[var(--accent)]">
            03 Gatekeeper
          </p>
          <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
            Six Browser Validation Checks
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
            Single match, visible, enabled, clickable, action works, page state.
          </p>
        </div>

        <div className="surface-subtle rounded-xl p-3.5">
          <p className="font-mono-label text-[10px] uppercase text-[var(--text-muted)]">
            04 Verdict &amp; Read-Only Interfaces
          </p>
          <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">
            Accept / Git-Diff Abstain / Reject
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
            Exposed via FastAPI, CLI, and read-only MCP server.
          </p>
        </div>
      </div>
    </figure>
  );
}
