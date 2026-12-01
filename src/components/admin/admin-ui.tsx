"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  User,
  Wrench,
  Briefcase,
  GraduationCap,
  Cpu,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
  Trash2,
} from "lucide-react";
import { logoutAdmin } from "@/actions/auth";
import type { ActionState } from "@/actions/admin";

const ADMIN_NAV = [
  { label: "Tableau de bord", href: "/admin", icon: LayoutDashboard },
  { label: "Profil & CV", href: "/admin/profil", icon: User },
  { label: "Missions & Projets", href: "/admin/missions", icon: Wrench },
  { label: "Expériences", href: "/admin/experiences", icon: Briefcase },
  { label: "Formations", href: "/admin/formations", icon: GraduationCap },
  { label: "Compétences", href: "/admin/competences", icon: Cpu },
  { label: "Messages", href: "/admin/messages", icon: Mail },
];

export function AdminSidebar({ adminEmail }: { adminEmail?: string | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-[#0B1220] p-5 text-white">
      <div>
        <div className="mb-8 flex items-center gap-3 border-b border-white/10 pb-5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1D4E89] font-heading text-xs font-bold text-[#F59E0B]">
            ALN
          </span>
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-semibold">
              Espace Admin
            </p>
            <p className="truncate text-xs text-[#CFE2F7]">
              {adminEmail ?? "Abdou Lahad Niang"}
            </p>
          </div>
        </div>

        <nav className="space-y-1">
          {ADMIN_NAV.map(({ label, href, icon: Icon }) => {
            const active =
              href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#1D4E89] text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon
                  className={`size-4 ${active ? "text-[#F59E0B]" : "text-[#CFE2F7]"}`}
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-8 space-y-2 border-t border-white/10 pt-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm text-[#CFE2F7] hover:bg-white/10"
        >
          <ExternalLink className="size-4" />
          Voir le site public
        </Link>
        <form action={logoutAdmin}>
          <button
            type="submit"
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm text-[#F59E0B] hover:bg-white/10"
          >
            <LogOut className="size-4" />
            Se déconnecter
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className="flex h-16 items-center justify-between bg-[#0B1220] px-5 text-white lg:hidden">
        <span className="font-heading text-sm font-semibold">
          Admin · ALN
        </span>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          className="flex size-10 items-center justify-center rounded-xl bg-white/10"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 top-16 z-40 bg-[#0B1220] lg:hidden">
          {navContent}
        </div>
      )}

      <aside className="hidden w-72 shrink-0 bg-[#0B1220] lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{navContent}</div>
      </aside>
    </>
  );
}

export function StatusBanner({ state }: { state: ActionState }) {
  if (state.status === "idle" || !state.message) return null;
  const ok = state.status === "success";
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
        ok
          ? "border-[#1D4E89]/30 bg-[#E4ECF5] text-[#1D4E89]"
          : "border-[#B45309]/40 bg-[#FEF3C7] text-[#92400E]"
      }`}
    >
      {ok ? (
        <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
      ) : (
        <AlertCircle className="mt-0.5 size-4 shrink-0" />
      )}
      <span>{state.message}</span>
    </div>
  );
}

export function ConfirmDeleteButton({
  onConfirm,
}: {
  onConfirm: () => Promise<void>;
}) {
  const [confirming, setConfirming] = useState(false);
  const [pending, start] = useTransition();

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#0F172A]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#92400E] hover:bg-[#FEF3C7]"
      >
        <Trash2 className="size-3.5" />
        Supprimer
      </button>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="cursor-pointer rounded-full border border-[#0F172A]/15 bg-white px-2.5 py-1 text-xs text-[#0F172A]"
      >
        Annuler
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          start(async () => {
            await onConfirm();
            setConfirming(false);
          })
        }
        className="cursor-pointer rounded-full bg-[#B45309] px-3 py-1 text-xs font-semibold text-white disabled:opacity-60"
      >
        {pending ? "..." : "Confirmer"}
      </button>
    </span>
  );
}
