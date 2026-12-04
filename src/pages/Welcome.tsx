import LandingNav from "@/components/landing/LandingNav";
import Hero from "@/components/landing/Hero";
import FactsStrip from "@/components/landing/FactsStrip";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Roles from "@/components/landing/Roles";
import AlertsDemo from "@/components/landing/AlertsDemo";
import ForecastDemo from "@/components/landing/ForecastDemo";
import Pricing from "@/components/landing/Pricing";
import Faq from "@/components/landing/Faq";
import FinalCta from "@/components/landing/FinalCta";
import LandingFooter from "@/components/landing/LandingFooter";

export default function Welcome() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />
      <main>
        <Hero />
        <FactsStrip />
        <Features />
        <HowItWorks />
        <Roles />
        <AlertsDemo />
        <ForecastDemo />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <LandingFooter />
    </div>
  );
}
