import { BookingSection } from "@/components/booking-section";
import { HeroSection } from "@/components/hero-section";
import { LocationSection } from "@/components/location-section";
import { ReviewsSection } from "@/components/reviews-section";
import { ServiceRequestProvider } from "@/components/service-request";
import { ServicesSection } from "@/components/services-section";
import { SpecialistsSection } from "@/components/specialists-section";

export default function HomePage() {
  return (
    <main id="content">
      <HeroSection />
      <ServiceRequestProvider>
        <ServicesSection />
        <BookingSection />
      </ServiceRequestProvider>
      <SpecialistsSection />
      <ReviewsSection />
      <LocationSection />
    </main>
  );
}
