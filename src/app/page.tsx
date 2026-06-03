import { AppDownloadSection } from "@/components/app-download-section";
import { AppPreview } from "@/components/app-preview";
import { BookingSection } from "@/components/booking-section";
import { CoverageSection } from "@/components/coverage-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroCarousel } from "@/components/hero-carousel";
import { JourneySection } from "@/components/journey-section";
import { PromoBannerGroup } from "@/components/promo-banner";
import { RoutesSection } from "@/components/routes-section";
import { ServicesSection } from "@/components/services-section";
import { StatsSection } from "@/components/stats-section";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroCarousel />
        <StatsSection />
        <ServicesSection />
        <PromoBannerGroup />
        <RoutesSection />
        <JourneySection />
        <CoverageSection />
        <BookingSection />
        <AppDownloadSection />
        <AppPreview />
      </main>
      <Footer />
    </>
  );
}
