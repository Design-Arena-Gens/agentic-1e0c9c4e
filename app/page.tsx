import { TopNav } from './components/TopNav';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { JobDiscovery } from './components/JobDiscovery';
import { EligibilityMatcher } from './components/EligibilityMatcher';
import { ApplicationJourney } from './components/ApplicationJourney';
import { ResourceHub } from './components/ResourceHub';
import { SuccessStories } from './components/SuccessStories';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="space-y-12 pb-24 pt-20">
        <Hero />
        <Highlights />
        <JobDiscovery />
        <EligibilityMatcher />
        <ApplicationJourney />
        <ResourceHub />
        <SuccessStories />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
