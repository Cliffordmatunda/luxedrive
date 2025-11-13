import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { HowItWorks } from "../components/HowItWorks";
import { RentalOptions } from "../components/RentalOptions";
import { Platforms } from "../components/Platforms";
import { TrustSection } from "../components/TrustSection";
import { CTASection } from "../components/CTASection";
import { Testimonials } from "../components/Testimonials";
import { FAQ } from "../components/FAQ";

export function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <RentalOptions />
      <Platforms />
      <Testimonials />
      <TrustSection /> 
      <FAQ />
      <CTASection />
    </>
  );
}

export default HomePage;