import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { BookingWidget } from "@/components/sections/booking-widget";
import { FleetSliderSection } from "@/components/sections/fleet-slider-section";
import { BrandSection } from "@/components/sections/brand-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ModelsSection } from "@/components/sections/models-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <BookingWidget />
      <FleetSliderSection />
      <BrandSection />
      <FeaturesSection />
      <ProcessSection />
      <ModelsSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
