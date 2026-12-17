import { ArrowRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { Reveal } from '../animations/Reveal';
import { ActionButton } from '../ui/Button';
import { MonogramMark } from '../ui/MonogramMark';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutPreviewSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-preview-heading"
      className="border-b border-[var(--border-subtle)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeader
                eyebrow={`About ${profile.fullName}`}
                title={profile.aboutHeadline}
                headingId="about-preview-heading"
              />
              <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)] measure-prose">
                {profile.aboutPreview.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </div>
              <div className="surface-subtle mt-6 rounded-xl p-4 measure-prose">
                <p className="font-mono-label text-[11px] uppercase text-[var(--accent)]">
                  Cross-Domain Versatility
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {profile.versatilityNote}
                </p>
              </div>
              <div className="mt-7">
                <ActionButton to="/about" variant="secondary">
                  <span>More About Background &amp; Education</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.05}>
              <MonogramMark />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
