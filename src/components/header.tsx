"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Wrench, ArrowUpRight } from "lucide-react";
import { CV_DATA } from "@/data/cv";

const NAV_LINKS = [
  { label: "Expertises", href: "#expertises" },
  { label: "Expériences", href: "#experiences" },
  { label: "Profil", href: "#profil" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Signet utilitaire suspendu en haut à gauche (signature renoenergie.ca, desktop) */}
      <Link
        href="#profil"
        className="fixed top-0 left-5 z-50 hidden w-[112px] flex-col items-center justify-center gap-2 bg-[#115740] px-3 py-5 text-center text-white shadow-md transition-transform duration-300 hover:translate-y-0.5 lg:flex"
      >
        <Wrench className="size-5 text-[#C9FA8E]" strokeWidth={1.75} />
        <span className="font-heading text-[11px] leading-tight font-semibold tracking-wide">
          Fiche
          <br />
          technique
        </span>
      </Link>

      {/* Navbar principale */}
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 py-3 shadow-xs backdrop-blur-md"
            : "bg-transparent py-4 lg:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 sm:px-8">
          {/* Mobile top bar */}
          <div className="flex w-full items-center justify-between lg:hidden">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              className="flex size-11 items-center justify-center rounded-xl border border-[#132529]/10 bg-white text-[#132529] shadow-xs"
            >
              <Menu className="size-5" />
            </button>

            <Link
              href="#accueil"
              className="flex items-center gap-2 font-heading text-base font-bold tracking-tight text-[#132529]"
            >
              <span className="flex size-7 items-center justify-center rounded-lg bg-[#115740] text-[11px] font-bold text-[#C9FA8E]">
                {CV_DATA.identite.initiales}
              </span>
              <span>Abdou L. Niang</span>
            </Link>

            <Link
              href="#contact"
              className="rounded-full bg-[#115740] px-3.5 py-2 text-xs font-semibold text-white"
            >
              Contact
            </Link>
          </div>

          {/* Desktop : Logo centré + barre pilule flottante */}
          <div className="hidden w-full flex-col items-center gap-3 lg:flex">
            {!scrolled && (
              <Link
                href="#accueil"
                className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight text-[#132529]"
              >
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#115740] text-xs font-bold text-[#C9FA8E]">
                  {CV_DATA.identite.initiales}
                </span>
                <span>{CV_DATA.identite.nom}</span>
              </Link>
            )}

            <nav
              aria-label="Navigation principale"
              className="flex items-center gap-1.5 rounded-full border border-[#132529]/10 bg-white/85 p-1.5 shadow-[0_6px_24px_rgba(19,37,41,0.06)] backdrop-blur-md"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#132529] transition-colors hover:bg-[#F4F4F3] hover:text-[#115740]"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="#missions"
                className="rounded-full bg-[#C9FA8E] px-5 py-2 text-sm font-semibold text-[#132529] transition-transform duration-200 hover:scale-[1.03]"
              >
                Missions &amp; Projets
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#115740] px-5 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.03] hover:bg-[#0D2B24]"
              >
                Contact
                <ArrowUpRight className="size-3.5" />
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Tiroir mobile plein écran vert pin profond */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0D2B24] p-6 text-white lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-heading text-base font-bold">
              {CV_DATA.identite.nom}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer le menu"
              className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-white"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex flex-col items-center gap-5 text-center">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-heading text-3xl font-semibold text-white transition-colors hover:text-[#C9FA8E]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-4 flex w-full max-w-xs flex-col gap-3">
              <Link
                href="#missions"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#C9FA8E] py-3.5 text-sm font-semibold text-[#132529]"
              >
                Missions &amp; Projets
              </Link>
              <Link
                href="#contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-white py-3.5 text-sm font-semibold text-[#132529]"
              >
                Prendre contact
              </Link>
            </div>
          </nav>

          <div className="flex flex-col items-center gap-1 text-center text-xs text-white/65">
            <Wrench className="size-4 text-[#C9FA8E]" />
            <span>
              {CV_DATA.identite.titre} · {CV_DATA.identite.localisation}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
