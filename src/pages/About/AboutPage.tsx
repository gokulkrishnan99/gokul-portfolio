import { ArrowRight, GraduationCap, Languages } from 'lucide-react';
import { ExpertiseSection } from '../../components/sections/ExpertiseSection';
import { SiteTestingSection } from '../../components/sections/SiteTestingSection';
import { ActionButton } from '../../components/ui/Button';
import { MonogramMark } from '../../components/ui/MonogramMark';
import { ResumeAction } from '../../components/ui/ResumeAction';
import { educationList } from '../../data/education';
import { profile } from '../../data/profile';

export function AboutPage() {
  const visibleEducation = educationList.filter((e) => e.visible);

  return (
    <>
      <section className="border-b border-[var(--border-subtle)] bg-ledger-grid py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono-label text-xs uppercase text-[var(--accent)]">
                About {profile.fullName}
              </p>
              <h1 className="fluid-page-title mt-3">{profile.aboutHeadline}</h1>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
                {profile.aboutExtended.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </div>

              <div className="surface-card mt-7 rounded-2xl p-5 measure-prose">
                <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">
                  Domain Versatility
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                  {profile.versatilityNote}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ActionButton to="/projects" variant="primary">
                  <span>View Case Studies</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
                <ResumeAction variant="secondary" />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <MonogramMark />

              <div className="surface-card rounded-2xl p-5">
                <div className="flex items-center gap-2">
                  <Languages className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h2 className="text-base font-bold text-[var(--text-primary)]">
                    Spoken Languages
                  </h2>
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {profile.spokenLanguages.map((lang) => (
                    <li
                      key={lang.language}
                      className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="font-medium text-[var(--text-primary)]">
                        {lang.language}
                      </span>
                      <span className="text-xs text-[var(--text-secondary)]">
                        {lang.proficiency}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="education-heading"
        className="border-b border-[var(--border-subtle)] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <h2 id="education-heading" className="fluid-section-title">
              Education
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {visibleEducation.map((edu) => (
              <article key={edu.id} className="surface-card rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono-label text-xs text-[var(--accent)]">{edu.period}</span>
                  {edu.score ? (
                    <span className="font-mono-label text-xs text-[var(--text-muted)]">
                      {edu.score}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2.5 text-lg font-bold text-[var(--text-primary)]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {edu.institution} · {edu.location}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ExpertiseSection />
      <SiteTestingSection />
    </>
  );
}
