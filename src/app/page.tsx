import { Header } from "@/components/header";
import { HeroBadge } from "@/components/hero-badge";
import { WorkSection } from "@/components/work-section";
import { AboutSection } from "@/components/about-section";
import { ContactFooter } from "@/components/contact-footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroBadge />
        <WorkSection />
        <AboutSection />
      </main>
      <ContactFooter />
    </>
  );
}
