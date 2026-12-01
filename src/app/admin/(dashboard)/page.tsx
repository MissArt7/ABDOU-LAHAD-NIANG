import { Suspense } from "react";
import Link from "next/link";
import {
  Wrench,
  Briefcase,
  GraduationCap,
  Cpu,
  Mail,
  ArrowRight,
  User,
} from "lucide-react";
import { getAdminData } from "@/lib/queries/portfolio";

async function DashboardContent() {
  const data = await getAdminData();
  const nonLus = data.messages.filter((m) => !m.est_lu).length;

  const kpis = [
    {
      label: "Missions & Projets",
      value: data.missions.length,
      href: "/admin/missions",
      icon: Wrench,
    },
    {
      label: "Expériences",
      value: data.experiences.length,
      href: "/admin/experiences",
      icon: Briefcase,
    },
    {
      label: "Formations",
      value: data.formations.length,
      href: "/admin/formations",
      icon: GraduationCap,
    },
    {
      label: "Compétences",
      value: data.competences.length,
      href: "/admin/competences",
      icon: Cpu,
    },
    {
      label: "Messages reçus",
      value: data.messages.length,
      badge: nonLus > 0 ? `${nonLus} non lu${nonLus > 1 ? "s" : ""}` : undefined,
      href: "/admin/messages",
      icon: Mail,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div>
        <p className="mb-1 text-xs font-semibold tracking-[0.14em] text-[#1D4E89] uppercase">
          Tableau de bord
        </p>
        <h1 className="font-heading text-3xl font-semibold text-[#0F172A]">
          Bienvenue, {data.profil.nom}
        </h1>
        <p className="mt-1 text-sm text-[#0F172A]/65">
          Gérez votre profil, votre photo, votre CV PDF et l&apos;ensemble de
          vos contenus industriels.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map(({ label, value, badge, href, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="group rounded-2xl border border-[#0F172A]/10 bg-white p-6 shadow-xs transition-all hover:border-[#1D4E89]"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#E4ECF5] text-[#1D4E89]">
                <Icon className="size-5" />
              </div>
              {badge && (
                <span className="rounded-full bg-[#F59E0B] px-2.5 py-0.5 text-xs font-semibold text-[#0F172A]">
                  {badge}
                </span>
              )}
            </div>
            <p className="font-heading text-3xl font-semibold text-[#0F172A]">
              {value}
            </p>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-sm text-[#0F172A]/65">{label}</p>
              <ArrowRight className="size-4 text-[#1D4E89] transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold text-[#0F172A]">
          Actions rapides
        </h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/profil"
            className="inline-flex items-center gap-2 rounded-full bg-[#1D4E89] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0B1220]"
          >
            <User className="size-4" />
            Modifier profil, photo &amp; CV PDF
          </Link>
          <Link
            href="/admin/missions"
            className="inline-flex items-center gap-2 rounded-full bg-[#CFE2F7] px-5 py-2.5 text-xs font-semibold text-[#0F172A] hover:bg-[#E4ECF5]"
          >
            <Wrench className="size-4" />
            Gérer les missions industrielles
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminHomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl space-y-5">
          <div className="h-10 w-64 animate-pulse rounded-xl bg-white" />
          <div className="h-48 animate-pulse rounded-2xl bg-white" />
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
