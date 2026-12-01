import { Suspense } from "react";
import { getAdminData } from "@/lib/queries/portfolio";
import { CompetencesManager } from "@/components/admin/sections-managers";

async function Content() {
  const { competences } = await getAdminData();
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="font-heading text-3xl font-semibold text-[#0F172A]">
        Compétences techniques
      </h1>
      <CompetencesManager competences={competences} />
    </div>
  );
}

export default function AdminCompetencesPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-white" />}>
      <Content />
    </Suspense>
  );
}
