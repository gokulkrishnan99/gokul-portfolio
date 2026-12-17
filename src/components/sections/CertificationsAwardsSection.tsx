import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react';
import { awards } from '../../data/awards';
import { certifications } from '../../data/certifications';
import { profile } from '../../data/profile';
import { Reveal } from '../animations/Reveal';
import { ActionButton } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';

export function CertificationsAwardsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials & Recognition"
          title="Certifications and honors"
          headingId="certifications-heading"
          description="Verified credential links extracted directly from source documentation, alongside team and builder recognitions."
          action={
            <ActionButton href={profile.links.credly} external variant="secondary">
              <span>Credly Profile</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </ActionButton>
          }
        />

        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-mono-label text-xs uppercase text-[var(--text-muted)]">
                Certifications
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <li
                    key={cert.id}
                    className="surface-card flex flex-col justify-between rounded-2xl p-4 sm:p-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <BadgeCheck
                          className="h-5 w-5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                          {cert.issuedDate}
                        </span>
                      </div>
                      <h4 className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                        {cert.name}
                        {cert.code ? ` (${cert.code})` : ''}
                      </h4>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                    </div>

                    {cert.url ? (
                      <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          <span>View credential</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : (
                      <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 font-mono-label text-[11px] text-[var(--text-muted)]">
                        Internal enterprise certification
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-mono-label text-xs uppercase text-[var(--text-muted)]">
                Awards &amp; Recognition
              </h3>
              <ul className="mt-4 space-y-3">
                {awards.map((award) => (
                  <li key={award.id} className="surface-card rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-2">
                      <Award className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                        {award.date}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-bold text-[var(--text-primary)]">
                      {award.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[var(--accent)]">{award.issuer}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {award.context}
                    </p>
                    {award.url ? (
                      <div className="mt-3 pt-2">
                        <a
                          href={award.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          <span>View recognition record</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
