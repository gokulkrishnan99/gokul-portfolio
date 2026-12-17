import { AboutPreviewSection } from '../../components/sections/AboutPreviewSection';
import { CertificationsAwardsSection } from '../../components/sections/CertificationsAwardsSection';
import { ContactCtaSection } from '../../components/sections/ContactCtaSection';
import { ExperienceSection } from '../../components/sections/ExperienceSection';
import { ExpertiseSection } from '../../components/sections/ExpertiseSection';
import { FeaturedProjectsSection } from '../../components/sections/FeaturedProjectsSection';
import { HeroSection } from '../../components/sections/HeroSection';
import { ImpactSection } from '../../components/sections/ImpactSection';
import { RecruiterStrip } from '../../components/sections/RecruiterStrip';
import { SiteTestingSection } from '../../components/sections/SiteTestingSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <RecruiterStrip />
      <ImpactSection />
      <AboutPreviewSection />
      <ExpertiseSection />
      <ExperienceSection />
      <FeaturedProjectsSection />
      <CertificationsAwardsSection />
      <SiteTestingSection />
      <ContactCtaSection />
    </>
  );
}
