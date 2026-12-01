import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#EDEDE9] px-6 text-center">
      <div className="max-w-md rounded-3xl bg-white p-10 shadow-sm">
        <span className="inline-block rounded-full bg-[#E2EFE5] px-3 py-1 text-xs font-semibold text-[#115740]">
          Erreur 404
        </span>
        <h1 className="mt-4 mb-3 font-heading text-2xl font-semibold text-[#132529]">
          Page introuvable
        </h1>
        <p className="mb-7 text-sm text-[#132529]/70">
          La page demandée n&apos;existe pas sur le portfolio d&apos;Abdou Lahad
          Niang.
        </p>
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#115740] px-6 text-sm font-semibold text-white hover:bg-[#0D2B24]"
        >
          <ArrowLeft className="size-4" />
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
