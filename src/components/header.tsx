"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { CV_DATA } from "@/data/cv";

const NAV_ITEMS = [
  { label: "Réalisations", href: "#realisations" },
  { label: "Parcours", href: "#parcours" },
  { label: "Compétences", href: "#competences" },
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

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 px-5 py-3.5 transition-all duration-300 sm:px-8 ${
        scrolled
          ? "border-b border-[#E2E6EC] bg-[#FAFAFA]/88 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Monogramme ALN chanfreiné haut-gauche */}
        <Link
          href="#accueil"
          aria-label="Accueil — Abdou Lahad Niang"
          className="chamfer-sm flex h-10 items-center gap-2.5 bg-[#14181F] px-3.5 font-mono text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#D97706]"
        >
          <span>{CV_DATA.identite.initiales}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
        </Link>

        {/* Groupe flottant haut-droite : pilules chanfreinées */}
        <div className="hidden items-center gap-2.5 md:flex">
          <nav
            aria-label="Navigation principale"
            className="chamfer-sm flex items-center gap-1 border border-[#E2E6EC] bg-white/95 px-2 py-1.5 backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-1.5 font-mono text-[12px] font-medium tracking-[0.08em] text-[#5B6574] uppercase transition-colors hover:text-[#14181F]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#contact"
            className="chamfer-sm inline-flex h-10 items-center gap-1.5 bg-[#14181F] px-4 font-mono text-[12px] font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#D97706]"
          >
            <Phone className="size-3.5" strokeWidth={1.75} />
            Contact
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        {/* Bouton mobile */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="chamfer-sm flex size-10 items-center justify-center border border-[#E2E6EC] bg-white/95 text-[#14181F] backdrop-blur-md md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="chamfer mx-auto mt-3 max-w-6xl border border-[#E2E6EC] bg-white p-5 shadow-lg md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 font-mono text-xs font-semibold tracking-[0.1em] text-[#14181F] uppercase hover:bg-[#F1F3F5]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="chamfer-sm mt-2 flex items-center justify-center gap-2 bg-[#D97706] px-4 py-3 font-mono text-xs font-semibold tracking-[0.1em] text-white uppercase"
            >
              Prendre contact
              <ArrowUpRight className="size-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
