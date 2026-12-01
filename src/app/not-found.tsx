import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="cad-grid flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="chamfer max-w-md border border-[#E2E6EC] bg-white p-10 shadow-sm">
        <p className="mb-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#D97706] uppercase">
          Erreur 404
        </p>
        <h1 className="mb-3 text-2xl font-semibold text-[#14181F]">
          Page introuvable
        </h1>
        <p className="mb-7 text-sm text-[#5B6574]">
          La ressource demandée n&apos;existe pas sur le portfolio d&apos;Abdou
          Lahad Niang.
        </p>
        <Link
          href="/"
          className="chamfer-sm inline-flex h-11 items-center gap-2 bg-[#14181F] px-5 font-mono text-xs font-semibold tracking-[0.08em] text-white uppercase hover:bg-[#D97706]"
        >
          <ArrowLeft className="size-4" />
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
