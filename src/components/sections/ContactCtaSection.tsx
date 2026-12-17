import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { Reveal } from '../animations/Reveal';
import { ActionButton } from '../ui/Button';

export function ContactCtaSection() {
  return (
    <section id="contact-cta" aria-labelledby="contact-cta-heading" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="surface-card rounded-3xl p-7 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono-label text-xs uppercase text-[var(--accent)]">
                  {profile.workModes} · {profile.preferredLocations.join(' · ')}
                </p>
                <h2 id="contact-cta-heading" className="fluid-section-title mt-2">
                  Let’s Build Something Meaningful.
                </h2>
                <p className="mt-3 text-base text-[var(--text-secondary)] measure-prose">
                  Open to conversations about engineering, test automation, intelligent systems, and
                  remote, hybrid, or on-site opportunities.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                <ActionButton href={`mailto:${profile.email}`} external={false} variant="primary">
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Email Me</span>
                </ActionButton>
                <ActionButton to="/contact" variant="secondary">
                  <span>Contact Details</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
                <ActionButton href={profile.links.linkedin} external variant="ghost">
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </ActionButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
