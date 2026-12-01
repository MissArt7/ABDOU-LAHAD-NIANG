"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { CV_DATA } from "@/data/cv";

export function HeroBadge() {
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: -(py - 0.5) * 14,
      y: (px - 0.5) * 16,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });

  return (
    <section
      id="accueil"
      className="cad-grid relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-5 pt-0 pb-10 sm:px-8"
      aria-label="Carte d'identité professionnelle"
    >
      {/* Lanière ancrée tout en haut du viewport (y = 0) */}
      <div className="flex flex-col items-center">
        <div
          aria-hidden="true"
          className="h-24 w-10 bg-gradient-to-b from-[#0F131A] via-[#222936] to-[#14181F] shadow-md sm:h-28"
        >
          <div className="mx-auto flex h-full w-full items-center justify-center border-x border-white/10">
            <span className="font-mono text-[9px] tracking-[0.26em] text-white/55 uppercase [writing-mode:vertical-rl]">
              EMI · CAO-DAO
            </span>
          </div>
        </div>

        {/* Fermoir métallique brossé */}
        <div aria-hidden="true" className="-mt-1 flex flex-col items-center">
          <div className="h-4 w-12 rounded-xs border border-[#94A3B8] bg-gradient-to-b from-[#F1F5F9] via-[#CBD5E1] to-[#94A3B8] shadow-xs" />
          <div className="h-3.5 w-4 rounded-b-sm border-x border-b border-[#64748B] bg-gradient-to-b from-[#CBD5E1] to-[#94A3B8]" />
        </div>

        {/* Badge physique interactif 3D avec reflet spéculaire */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={resetTilt}
          className="animate-focus-reveal -mt-1 [perspective:1100px]"
        >
          <div
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
            className="chamfer relative w-[332px] overflow-hidden border border-[#DCE1E8] bg-white p-6 shadow-[0_28px_70px_rgba(20,24,31,0.12)] transition-transform duration-200 ease-out sm:w-[400px] sm:p-7"
          >
            {/* Reflet lumineux dynamique */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60 transition-opacity"
              style={{
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(217,119,6,0.09), transparent 55%)`,
              }}
            />

            {/* Fente du badge */}
            <div
              aria-hidden="true"
              className="mx-auto mb-5 h-2 w-14 rounded-full border border-[#DCE1E8] bg-[#F1F3F5]"
            />

            {/* En-tête technique du badge */}
            <div className="relative mb-5 flex items-center justify-between border-b border-[#E2E6EC] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center bg-[#14181F] font-mono text-xs font-bold text-white">
                  {CV_DATA.identite.initiales}
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-[#5B6574] uppercase">
                    ID {CV_DATA.identite.badgeId}
                  </p>
                  <p className="font-mono text-[11px] font-semibold text-[#14181F]">
                    GÉNIE MÉCANIQUE
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#FEF3C7] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[#B45309] uppercase">
                <span className="size-1.5 rounded-full bg-[#D97706]" />
                Actif
              </span>
            </div>

            {/* Bloc identité principale */}
            <div className="relative mb-5 flex items-center gap-4">
              <div className="chamfer-sm relative flex size-16 shrink-0 items-center justify-center border border-[#E2E6EC] bg-[#F1F3F5]">
                <Wrench className="size-7 text-[#14181F]" strokeWidth={1.5} />
                <span className="absolute right-1 bottom-1 flex size-4 items-center justify-center rounded-full bg-[#D97706] text-white">
                  <ShieldCheck className="size-2.5" strokeWidth={2.5} />
                </span>
              </div>

              <div className="min-w-0">
                <h1 className="text-xl font-bold tracking-tight text-[#14181F] sm:text-2xl">
                  {CV_DATA.identite.nom}
                </h1>
                <p className="mt-0.5 font-mono text-xs font-medium tracking-[0.08em] text-[#D97706] uppercase">
                  {CV_DATA.identite.titre}
                </p>
              </div>
            </div>

            {/* Positionnement court */}
            <p className="relative mb-5 text-[14px] leading-relaxed text-[#5B6574]">
              Conception mécanique CAO-DAO (SolidWorks, AutoCAD, Tekla),
              maintenance industrielle et suivi de projets.
            </p>

            {/* Métadonnées badge */}
            <div className="relative grid grid-cols-2 gap-3 border-t border-[#E2E6EC] pt-4 font-mono text-[11px]">
              <div>
                <p className="text-[10px] text-[#5B6574] uppercase">Base</p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#14181F]">
                  <MapPin className="size-3 text-[#D97706]" />
                  {CV_DATA.identite.localisation}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-[#5B6574] uppercase">
                  Poste actuel
                </p>
                <p className="mt-0.5 font-medium text-[#14181F]">
                  EMI · CAO-DAO
                </p>
              </div>
            </div>

            {/* Bandeau technique */}
            <div
              aria-hidden="true"
              className="relative mt-5 flex items-center justify-between border-t border-dashed border-[#E2E6EC] pt-3 font-mono text-[10px] tracking-[0.18em] text-[#5B6574]/75"
            >
              <span>SOLIDWORKS · AUTOCAD · TEKLA</span>
              <span>SN</span>
            </div>
          </div>
        </div>
      </div>

      {/* CTA principal chanfreiné + indice adapté mobile/desktop */}
      <div className="mt-8 flex flex-col items-center gap-3.5">
        <Link
          href="#realisations"
          className="chamfer inline-flex h-12 items-center gap-2.5 bg-[#D97706] px-7 font-mono text-xs font-semibold tracking-[0.12em] text-white uppercase shadow-[0_10px_28px_rgba(217,119,6,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B45309]"
        >
          Découvrir les réalisations
          <ArrowDownRight className="size-4" strokeWidth={2} />
        </Link>
        <p className="font-mono text-[11px] tracking-[0.1em] text-[#5B6574] uppercase">
          <span className="hidden md:inline">
            Déplacez le curseur sur le badge ·{" "}
          </span>
          Scrollez pour explorer
        </p>
      </div>
    </section>
  );
}
