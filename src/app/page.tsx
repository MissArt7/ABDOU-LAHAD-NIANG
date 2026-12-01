import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { PillarsSection } from "@/components/pillars-section";
import { StandardsSection } from "@/components/standards-section";
import { MissionsSection } from "@/components/missions-section";
import { ProfileSection } from "@/components/profile-section";
import { ContactFooter } from "@/components/contact-footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PillarsSection />
        <StandardsSection />
        <MissionsSection />
        <ProfileSection />
      </main>
      <ContactFooter />
    </>
  );
}
