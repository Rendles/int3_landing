import { AudienceSection } from "@/components/landing/audience-section";
import { DashboardShowcase } from "@/components/landing/dashboard-showcase";
import { ExplainerSection } from "@/components/landing/explainer-section";
import { FaqSection } from "@/components/landing/faq-section";
import { FinalCtaSection } from "@/components/landing/final-cta-section";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { LogoStrip } from "@/components/landing/logo-strip";
import { PillarsSection } from "@/components/landing/pillars-section";
import { PositioningSection } from "@/components/landing/positioning-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { TrustSection } from "@/components/landing/trust-section";
import { UseCaseSection } from "@/components/landing/use-case-section";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-mesh-radial opacity-90" />
      <Header />
      <HeroSection />
      <LogoStrip />
      <PositioningSection />
      <ProblemSection />
      <PillarsSection />
      <HowItWorksSection />
      <DashboardShowcase />
      <ExplainerSection />
      <UseCaseSection />
      <TrustSection />
      <AudienceSection />
      <FaqSection />
      <FinalCtaSection />
      <Footer />
    </main>
  );
}
