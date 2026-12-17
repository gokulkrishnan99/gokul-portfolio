import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { siteConfig } from '../../data/config';
import { profile } from '../../data/profile';

export function Footer() {
  const year = siteConfig.buildDate.slice(0, 4);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              {profile.avatar ? (
                <span className="inline-flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-[var(--accent-border)] bg-[var(--bg-secondary)]">
                  <picture>
                    <source srcSet={profile.avatar} type="image/webp" />
                    <img
                      src={profile.avatarFallback ?? profile.avatar}
                      alt=""
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      className="h-8 w-8 object-cover object-top"
                    />
                  </picture>
                </span>
              ) : (
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--bg-secondary)] font-mono-label text-xs font-bold text-[var(--accent)]">
                  {profile.monogram}
                </span>
              )}
              <span className="text-sm font-bold text-[var(--text-primary)]">
                {profile.fullName}
              </span>
            </div>
            <p className="mt-3 text-sm text-[var(--text-secondary)] measure-prose">
              {profile.roleTitle}. {profile.remoteReadiness}.
            </p>
            <p className="mt-2 font-mono-label text-xs text-[var(--text-muted)]">
              Base: {profile.location} ({profile.timezone}) · Preferred:{' '}
              {profile.preferredLocations.join(' · ')}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-label text-xs uppercase text-[var(--text-muted)]">Navigation</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-flex min-h-[36px] items-center text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-flex min-h-[36px] items-center text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="inline-flex min-h-[36px] items-center text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[36px] items-center text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/#evidence-legend"
                  className="inline-flex min-h-[36px] items-center text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  Evidence Legend
                </Link>
              </li>
              <li>
                <Link
                  to="/#site-testing"
                  className="inline-flex min-h-[36px] items-center text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  How It’s Tested
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-label text-xs uppercase text-[var(--text-muted)]">
              Verified Profiles
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[36px] items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  <span>Email</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profile.links.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  <span>Credly</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.fullName}. Prerendered static architecture · Zero third-party
            tracking.
          </p>
          <p className="font-mono-label text-[11px]">Built {siteConfig.buildDate}</p>
        </div>
      </div>
    </footer>
  );
}
