import { Link } from 'react-router';
import { skillCategories } from '../../data/skills';
import { Reveal } from '../animations/Reveal';
import { EvidenceBadge } from '../ui/EvidenceBadge';
import { SectionHeader } from '../ui/SectionHeader';

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Categorized engineering capabilities"
          headingId="expertise-heading"
          description="Tools and architecture practices applied across production-oriented delivery and personal research, linked to supporting evidence."
        />

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat) => (
              <article
                key={cat.id}
                className="surface-subtle flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{cat.title}</h3>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <li
                        key={item.name}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        <span>{item.name}</span>
                        {item.evidence ? <EvidenceBadge type={item.evidence} compact /> : null}
                      </li>
                    ))}
                  </ul>
                </div>

                {cat.usedIn ? (
                  <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                    Used in:{' '}
                    <Link
                      to={cat.usedIn.to}
                      className="font-medium text-[var(--accent)] hover:underline"
                    >
                      {cat.usedIn.label}
                    </Link>
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
