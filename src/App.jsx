import BrandNav from './components/BrandNav.jsx';
import HeroJourney from './components/HeroJourney.jsx';
import { ContactSection, FeaturesSection, PlatformSection, ProofRail, SiteFooter, WorkflowSection } from './components/Sections.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#platform">Skip to platform overview</a>
      <BrandNav />
      <main>
        <HeroJourney />
        <ProofRail />
        <PlatformSection />
        <FeaturesSection />
        <WorkflowSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
