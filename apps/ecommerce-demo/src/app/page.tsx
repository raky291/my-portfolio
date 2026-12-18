import { CatalogSection } from "@/components/catalog-section";
import { ContactSection } from "@/components/contact-section";
import { FaqSection } from "@/components/faq-section";
import { HeroSection } from "@/components/hero-section";
import { OriginsSection } from "@/components/origins-section";

export default function HomePage() {
  return (
    <main id="content">
      <HeroSection />
      <CatalogSection />
      <OriginsSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
