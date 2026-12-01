import { Suspense } from "react";
import { getAdminData } from "@/lib/queries/portfolio";
import { ProfilManager } from "@/components/admin/profil-manager";

async function ProfilContent() {
  const { profil } = await getAdminData();
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="font-heading text-3xl font-semibold text-[#0F172A]">
        Profil, Photo &amp; CV
      </h1>
      <ProfilManager profil={profil} />
    </div>
  );
}

export default function AdminProfilPage() {
  return (
    <Suspense
      fallback={<div className="h-64 animate-pulse rounded-3xl bg-white" />}
    >
      <ProfilContent />
    </Suspense>
  );
}
