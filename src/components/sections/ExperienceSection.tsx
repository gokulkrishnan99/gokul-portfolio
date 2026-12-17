import { experienceList } from '../../data/experience';
import { Reveal } from '../animations/Reveal';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { SectionHeader } from '../ui/SectionHeader';

export function ExperienceSection() {
  const primary = experienceList.filter((item) => item.tier === 'primary');
  const secondary = experienceList.filter((item) => item.tier === 'secondary');

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience Timeline"
          title="Cognizant · Bengaluru · July 2024 – Present"
          headingId="experience-heading"
          description="Clear distinction between team frameworks, co-developed automation suites, and independently built AI agent pipelines."
        />

        <Reveal>
          <ol className="space-y-6">
            {primary.map((item) => (
              <li key={item.id} className="surface-card relative rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                      {item.organization} · {item.location}
                      {item.domain ? ` — ${item.domain}` : ''}
                    </p>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </div>

                {item.summary ? (
                  <p className="mt-4 text-sm font-medium text-[var(--text-primary)] measure-prose">
                    {item.summary}
                  </p>
                ) : null}

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.highlights.map((hl) => (
                    <li key={hl.text.slice(0, 32)} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span className="flex-1">
                        {hl.text}{' '}
                        {hl.evidence ? (
                          <EvidenceBadge type={hl.evidence} compact className="ml-1 align-middle" />
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          {secondary.length > 0 ? (
            <div className="mt-6">
              {secondary.map((item) => (
                <div
                  key={item.id}
                  className="surface-subtle flex flex-col gap-1 rounded-xl px-5 py-3.5 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {item.organization}
                    </span>{' '}
                    · {item.role} — {item.highlights[0]?.text}
                  </div>
                  <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
