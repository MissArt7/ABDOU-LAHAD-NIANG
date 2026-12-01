"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CV_DATA } from "@/data/cv";
import type { DbMission } from "@/lib/queries/portfolio";

export function MissionsSection({
  missions: propMissions,
}: {
  missions?: DbMission[];
}) {
  const [index, setIndex] = useState(0);
  const missions =
    propMissions && propMissions.length > 0
      ? propMissions
      : CV_DATA.missionsIndustrielles;
  const safeIndex = index < missions.length ? index : 0;
  const active = missions[safeIndex];

  const prev = () => setIndex((i) => (i === 0 ? missions.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === missions.length - 1 ? 0 : i + 1));

  return (
    <section
      id="missions"
      className="bg-white px-3 py-12 sm:px-5 lg:py-16"
      aria-labelledby="missions-titre"
    >
      {/* Conteneur encadré vert-charbon profond avec encoche lime en haut à droite (signature renoenergie.ca) */}
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16">
        {/* Badge flèche lime en coin haut-droite */}
        <a
          href="#contact"
          aria-label="Discuter d'un projet similaire"
          className="absolute top-0 right-0 flex size-14 items-center justify-center rounded-bl-2xl bg-[#F59E0B] text-[#0F172A] transition-transform hover:scale-105 sm:size-16"
        >
          <ArrowUpRight className="size-6" strokeWidth={2.25} />
        </a>

        <div className="mx-auto max-w-6xl">
          {/* Ligne supérieure : titre + contrôles slider */}
          <div className="mb-10 flex flex-col justify-between gap-6 pr-14 lg:flex-row lg:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#F59E0B] uppercase">
                Missions &amp; Réalisations Industrielles
              </p>
              <h2
                id="missions-titre"
                className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                Des interventions concrètes sur le{" "}
                <span className="text-[#CFE2F7]">terrain industriel</span>
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Mission précédente"
                className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                <ArrowLeft className="size-4" />
              </button>
              <span className="min-w-12 text-center text-xs font-semibold text-white/75">
                0{index + 1} / 0{missions.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Mission suivante"
                className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>

          {/* Sélecteur de missions (style boutons rectangulaires renoenergie.ca) */}
          <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {missions.map((m, idx) => {
              const isSelected = idx === index;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`cursor-pointer rounded-xl p-4 text-left transition-all ${
                    isSelected
                      ? "bg-[#CFE2F7] text-[#0F172A]"
                      : "border border-white/15 bg-white/5 text-white hover:border-[#CFE2F7]/50 hover:bg-white/10"
                  }`}
                >
                  <p
                    className={`text-[11px] font-semibold uppercase ${
                      isSelected ? "text-[#1D4E89]" : "text-[#F59E0B]"
                    }`}
                  >
                    {m.code} · {m.categorie}
                  </p>
                  <p className="mt-1 line-clamp-2 font-heading text-sm font-semibold">
                    {m.titre}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Détail de la mission sélectionnée + étapes numérotées */}
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#0B1220] p-6 sm:p-9 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-semibold text-[#0F172A]">
                  {active.periode}
                </span>
                <h3 className="mt-4 font-heading text-2xl font-semibold text-white">
                  {active.titre}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#CFE2F7]">
                  {active.organisation} — {active.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  {active.resume}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {active.outils.map((outil) => (
                  <span
                    key={outil}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#CFE2F7]"
                  >
                    {outil}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:col-span-7">
              {active.livrables.map((livrable, idx) => (
                <div
                  key={livrable}
                  className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#1D4E89] font-heading text-sm font-bold text-[#F59E0B]">
                    {idx + 1}.
                  </span>
                  <p className="text-sm leading-relaxed text-white/90 sm:text-[15px]">
                    {livrable}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
