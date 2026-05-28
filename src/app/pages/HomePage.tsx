import { Hero } from '../components/Hero';
import { TrustSignals } from '../components/TrustSignals';
import { Services } from '../components/Services';
import { FeaturedWorkers } from '../components/FeaturedWorkers';
import { HowItWorks } from '../components/HowItWorks';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { CTA } from '../components/CTA';
import { Footer } from '../components/Footer';

export function HomePage() {
  return (
    <div className="relative z-10">
      <Hero />
      <TrustSignals />
      <Services />
      <FeaturedWorkers />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}
