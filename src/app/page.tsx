import { Suspense } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { PillarsSection } from "@/components/pillars-section";
import { StandardsSection } from "@/components/standards-section";
import { MissionsSection } from "@/components/missions-section";
import { ProfileSection } from "@/components/profile-section";
import { ContactFooter } from "@/components/contact-footer";
import { getPublicPortfolioData } from "@/lib/queries/portfolio";

async function DynamicPortfolio() {
  const data = await getPublicPortfolioData();
  return (
    <>
      <HeroSection />
      <PillarsSection />
      <StandardsSection experiences={data.experiences} />
      <MissionsSection missions={data.missions} />
      <ProfileSection
        profil={data.profil}
        formations={data.formations}
        competences={data.competences}
      />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Suspense
          fallback={
            <>
              <HeroSection />
              <PillarsSection />
            </>
          }
        >
          <DynamicPortfolio />
        </Suspense>
      </main>
      <ContactFooter />
    </>
  );
}
