import { Suspense } from "react";
import { getAdminData } from "@/lib/queries/portfolio";
import { MissionsManager } from "@/components/admin/sections-managers";

async function Content() {
  const { missions } = await getAdminData();
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="font-heading text-3xl font-semibold text-[#0F172A]">
        Missions &amp; Projets industriels
      </h1>
      <MissionsManager missions={missions} />
    </div>
  );
}

export default function AdminMissionsPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-white" />}>
      <Content />
    </Suspense>
  );
}
