import { Header } from '@/components/landing/header';
import { HeroSection } from '@/components/landing/hero-section';
import { PainPointsSection } from '@/components/landing/pain-points-section';
import { ValuePillarsSection } from '@/components/landing/value-pillars-section';
import { BonusesSection } from '@/components/landing/bonuses-section';
import { PriceAnchorSection } from '@/components/landing/price-anchor-section';
import { FinalCTASection } from '@/components/landing/final-cta-section';
import { Footer } from '@/components/landing/footer';
import { FAQSection } from '@/components/landing/faq-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <PainPointsSection />
        <ValuePillarsSection />
        <BonusesSection />
        <PriceAnchorSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}
