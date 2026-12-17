import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Layers, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router';
import { profile } from '../../data/profile';
import { SIX_VALIDATION_CHECKS } from '../../data/projects';
import { Reveal } from '../animations/Reveal';
import { ActionButton } from '../ui/Button';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { ResumeAction } from '../ui/ResumeAction';
import { VerdictPill } from '../ui/VerdictPill';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-ledger-grid"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--pass-fg)]"
                  aria-hidden="true"
                />
                <span className="font-mono-label text-[11px] uppercase text-[var(--text-secondary)]">
                  Open to SDET &amp; AI QA Roles · {profile.workModes}
                </span>
              </div>

              <h1 id="hero-heading" className="fluid-hero mt-6">
                Autonomy isn’t a prompt — <br />
                <span className="text-[var(--accent)]">it’s an architecture.</span>
              </h1>

              <p className="mt-5 text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                {profile.heroSubhead}
              </p>

              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] measure-prose sm:text-lg">
                {profile.heroSupport}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ActionButton to="/projects" variant="primary">
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
                <ResumeAction variant="secondary" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 font-medium hover:text-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 font-medium hover:text-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={profile.links.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 font-medium hover:text-[var(--accent)]"
                >
                  <span>Credly Badges</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.06}>
              <aside
                aria-label="Governed AI QA architecture overview"
                className="surface-card rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    <span className="font-mono-label text-xs uppercase text-[var(--text-primary)]">
                      Governed AI QA Architecture
                    </span>
                  </div>
                  <VerdictPill label="Verified Before PR" tone="pass" />
                </div>

                <ol className="mt-4 space-y-3">
                  {/* Stage 1: Generate */}
                  <li className="surface-subtle rounded-xl p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-label text-[11px] uppercase text-[var(--accent)]">
                        01 · Generate (Jira → E2E Scripts)
                      </span>
                      <EvidenceBadge type="client-delivered" compact />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      AI agents draft tests from requirements using framework guidelines — zero
                      client code sent to an LLM (~20–40 min vs ~2 days).
                    </p>
                  </li>

                  {/* Stage 2: Verify */}
                  <li className="surface-subtle rounded-xl p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-label text-[11px] uppercase text-[var(--info-fg)]">
                        02 · Verify (Runtime Checks)
                      </span>
                      <EvidenceBadge type="saved-page" compact />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Generated scripts run on WireMock stubs; self-healing fixes must pass 6 live
                      browser checks before acceptance:
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {SIX_VALIDATION_CHECKS.map((check) => (
                        <li
                          key={check.id}
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          <Check
                            className="h-3 w-3 shrink-0 text-[var(--pass-fg)]"
                            aria-hidden="true"
                          />
                          <span>{check.label}</span>
                        </li>
                      ))}
                    </ul>
                  </li>

                  {/* Stage 3: Decide */}
                  <li className="surface-subtle rounded-xl p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-label text-[11px] uppercase text-[var(--text-primary)]">
                        03 · Decide (Safe Verdict Before PR)
                      </span>
                      <EvidenceBadge type="mock-llm" compact />
                    </div>
                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      <div
                        className="rounded-lg border p-2"
                        style={{
                          borderColor: 'var(--pass-border)',
                          backgroundColor: 'var(--pass-bg)',
                        }}
                      >
                        <p
                          className="inline-flex items-center gap-1 font-mono-label text-[10px] font-semibold uppercase"
                          style={{ color: 'var(--pass-fg)' }}
                        >
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Pass</span>
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-[var(--text-primary)]">
                          Verified &amp; ready for PR
                        </p>
                      </div>

                      <div
                        className="rounded-lg border p-2"
                        style={{
                          borderColor: 'var(--warn-border)',
                          backgroundColor: 'var(--warn-bg)',
                        }}
                      >
                        <p
                          className="font-mono-label text-[10px] font-semibold uppercase"
                          style={{ color: 'var(--warn-fg)' }}
                        >
                          Abstain
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-[var(--text-primary)]">
                          Low confidence → review patch
                        </p>
                      </div>

                      <div
                        className="rounded-lg border p-2"
                        style={{
                          borderColor: 'var(--fail-border)',
                          backgroundColor: 'var(--fail-bg)',
                        }}
                      >
                        <p
                          className="inline-flex items-center gap-1 font-mono-label text-[10px] font-semibold uppercase"
                          style={{ color: 'var(--fail-fg)' }}
                        >
                          <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                          <span>Blocked</span>
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-[var(--text-primary)]">
                          110/110 wrong fixes rejected
                        </p>
                      </div>
                    </div>
                  </li>
                </ol>

                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-right">
                  <Link
                    to="/#impact"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    <span>Inspect measured impact &amp; case studies</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
