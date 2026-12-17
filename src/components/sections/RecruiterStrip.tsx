import { Award, FileText, Globe2, Layers, Terminal } from 'lucide-react';
import { siteConfig } from '../../data/config';
import { profile } from '../../data/profile';

export function RecruiterStrip() {
  return (
    <section
      aria-label="30-second recruiter summary"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-12 md:items-center">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 md:col-span-9">
            <div className="flex items-start gap-2.5">
              <Terminal
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <div>
                <p className="font-mono-label text-[10px] uppercase text-[var(--text-muted)]">
                  Role
                </p>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {profile.roleTitle}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="font-mono-label text-[10px] uppercase text-[var(--text-muted)]">
                  Experience
                </p>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {siteConfig.experienceLabel} · {profile.currentOrganization}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="font-mono-label text-[10px] uppercase text-[var(--text-muted)]">
                  Core Stack
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {profile.coreStackSummary.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <p className="font-mono-label text-[10px] uppercase text-[var(--text-muted)]">
                  Work Mode &amp; Locations
                </p>
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  {profile.workModes}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {profile.preferredLocations.join(' · ')} · US/UK/GCC overlap
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
            {siteConfig.resume.available && siteConfig.resume.url ? (
              <a
                href={siteConfig.resume.url}
                download="Gokulakrishnan_K_Resume.pdf"
                aria-label={`Download Resume (PDF, ${siteConfig.resume.sizeLabel})`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-tint)] px-3 py-1.5 font-mono-label text-[11px] text-[var(--accent)] hover:bg-[var(--bg-hover)] no-underline"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            ) : null}
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-label text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline"
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-label text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline"
            >
              LinkedIn
            </a>
            <a
              href={profile.links.credly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-label text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] no-underline"
            >
              Credly
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
