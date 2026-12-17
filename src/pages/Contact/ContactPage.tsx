import { ArrowUpRight, Check, Copy, Globe2, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { ActionButton } from '../../components/ui/Button';
import { ResumeAction } from '../../components/ui/ResumeAction';
import { profile } from '../../data/profile';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-ledger-grid py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header>
          <p className="font-mono-label text-xs uppercase text-[var(--accent)]">
            Contact &amp; Availability
          </p>
          <h1 className="fluid-page-title mt-3">Let’s Build Something Meaningful.</h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] measure-prose sm:text-lg">
            Open to conversations about engineering, test automation, intelligent systems, and
            remote, hybrid, or on-site SDET / AI-augmented QA automation opportunities.
          </p>
        </header>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[var(--accent)]">
              <Mail className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-base font-bold text-[var(--text-primary)]">Direct Email</h2>
            </div>
            <p className="mt-3 break-all font-mono-label text-sm text-[var(--text-primary)]">
              {profile.email}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <ActionButton href={`mailto:${profile.email}`} external={false} variant="primary">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Send Email</span>
              </ActionButton>
              <ActionButton type="button" variant="secondary" onClick={handleCopyEmail}>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-[var(--pass-fg)]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy Address'}</span>
              </ActionButton>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[var(--accent)]">
              <Globe2 className="h-5 w-5" aria-hidden="true" />
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Work Modes &amp; Preferred Locations
              </h2>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              <span>
                Base: {profile.location} · {profile.timezone}
              </span>
            </p>
            <dl className="mt-3 space-y-1.5 text-xs">
              <div className="flex flex-wrap gap-1.5">
                <dt className="font-mono-label uppercase text-[var(--text-muted)]">Work modes:</dt>
                <dd className="m-0 font-semibold text-[var(--text-primary)]">
                  {profile.workModes}
                </dd>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <dt className="font-mono-label uppercase text-[var(--text-muted)]">
                  Preferred hubs:
                </dt>
                <dd className="m-0 text-[var(--text-secondary)]">
                  {profile.preferredLocations.join(' · ')}
                </dd>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <dt className="font-mono-label uppercase text-[var(--text-muted)]">Overlap:</dt>
                <dd className="m-0 text-[var(--text-secondary)]">US / UK / GCC time zones</dd>
              </div>
            </dl>
            <div className="mt-5">
              <ResumeAction variant="secondary" />
            </div>
          </div>
        </div>

        <section aria-labelledby="profiles-heading" className="surface-card mt-6 rounded-2xl p-6">
          <h2 id="profiles-heading" className="text-base font-bold text-[var(--text-primary)]">
            Verified Profiles
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-subtle flex min-h-[56px] items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-border)] no-underline"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-subtle flex min-h-[56px] items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-border)] no-underline"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </a>
            <a
              href={profile.links.credly}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-subtle flex min-h-[56px] items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-border)] no-underline"
            >
              <span>Credly</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
