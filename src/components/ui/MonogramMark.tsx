import { profile } from '../../data/profile';
import { VerdictPill } from './VerdictPill';

interface MonogramMarkProps {
  className?: string;
}

export function MonogramMark({ className = '' }: MonogramMarkProps) {
  if (profile.photo) {
    return (
      <figure
        className={`surface-card overflow-hidden rounded-2xl border border-[var(--border-strong)] ${className}`}
      >
        <div className="aspect-square w-full overflow-hidden bg-[var(--bg-secondary)]">
          <picture>
            <source srcSet={profile.photo} type="image/webp" />
            <img
              src={profile.photoFallback ?? profile.photo}
              alt="K Gokulakrishnan, SDET and AI-Augmented Test Automation Engineer"
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover object-top"
            />
          </picture>
        </div>

        <figcaption className="space-y-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-label text-[var(--text-muted)]">IDENTITY</span>
            <span className="font-semibold text-[var(--text-primary)]">{profile.fullName}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-label text-[var(--text-muted)]">BASE</span>
            <span className="text-[var(--text-secondary)]">{profile.location}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-label text-[var(--text-muted)]">DOMAINS</span>
            <span className="text-[var(--text-secondary)]">Communications · IoT</span>
          </div>
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className={`surface-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 ${className}`}
      aria-label={`${profile.fullName} verification identity mark`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
        <span className="font-mono-label text-[11px] uppercase text-[var(--text-muted)]">
          ENGINEER RECORD
        </span>
        <VerdictPill label="VERIFIED" tone="pass" />
      </div>

      <div className="my-8 flex items-center justify-center">
        <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-secondary)]">
          <span
            className="font-mono-label text-4xl font-bold tracking-wider text-[var(--accent)]"
            aria-hidden="true"
          >
            {profile.monogram}
          </span>
        </div>
      </div>

      <div className="space-y-1.5 border-t border-[var(--border-subtle)] pt-4 text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-label text-[var(--text-muted)]">IDENTITY</span>
          <span className="font-medium text-[var(--text-primary)]">{profile.fullName}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-label text-[var(--text-muted)]">BASE</span>
          <span className="text-[var(--text-secondary)]">{profile.location}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-label text-[var(--text-muted)]">DOMAINS</span>
          <span className="text-[var(--text-secondary)]">Communications · IoT</span>
        </div>
      </div>
    </div>
  );
}
