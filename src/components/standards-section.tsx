"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { CV_DATA } from "@/data/cv";
import type { DbExperience } from "@/lib/queries/portfolio";

const PULL_QUOTES = [
  "Conception 3D, suivi terrain SOCOCIM et pilotage de maintenance au sein d'EMI.",
  "Certification avancée en calcul et modélisation de structures sur ROBOT & Tekla.",
  "Rigueur en maintenance préventive, alignement moteurs et câblage pneumatique.",
];

export function StandardsSection({
  experiences,
}: {
  experiences?: DbExperience[];
}) {
  const list = experiences && experiences.length > 0 ? experiences : CV_DATA.experiences;
  const [activeIndex, setActiveIndex] = useState(0);
  const safeIndex = activeIndex < list.length ? activeIndex : 0;
  const current = list[safeIndex];

  return (
    <section
      id="experiences"
      className="bg-[#E4ECF5] px-5 py-20 sm:px-8 lg:py-28"
      aria-labelledby="experiences-titre"
    >
      <div className="mx-auto max-w-6xl">
        {/* En-tête + onglets carrés numérotés 1, 2, 3 (signature renoenergie.ca) */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#1D4E89] uppercase">
              Parcours professionnel
            </p>
            <h2
              id="experiences-titre"
              className="font-heading text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl"
            >
              Expériences clés
            </h2>
          </div>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Sélectionner une expérience"
          >
            {list.map((exp, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={exp.organisation}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg font-heading text-sm font-semibold transition-all ${
                    active
                      ? "bg-white text-[#0F172A] shadow-sm"
                      : "bg-[#CFE2F7]/60 text-[#1D4E89] hover:bg-white/70"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split 2 colonnes : détail à gauche, citation impact à droite */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="rounded-2xl bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)] sm:p-9 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#1D4E89] px-3 py-1 text-xs font-semibold text-white">
                {current.periode}
              </span>
              <span className="rounded-full bg-[#E4ECF5] px-3 py-1 text-xs font-semibold text-[#1D4E89]">
                {current.sigle}
              </span>
            </div>

            <h3 className="font-heading text-xl font-semibold text-[#0F172A] sm:text-2xl">
              {current.poste}
            </h3>
            <p className="mt-1 mb-6 text-sm font-medium text-[#1D4E89]">
              {current.organisation}
            </p>

            <ul className="space-y-3">
              {current.missions.map((mission) => (
                <li
                  key={mission}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#0F172A]/85 sm:text-[15px]"
                >
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#CFE2F7] text-[#1D4E89]">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5 lg:pt-4">
            <p className="font-heading text-2xl leading-[1.2] font-semibold tracking-tight text-[#0F172A] sm:text-3xl">
              « {PULL_QUOTES[safeIndex] ?? current.poste} »
            </p>
            <div className="flex flex-wrap gap-2">
              {list.map((exp, idx) => (
                <button
                  key={`${exp.sigle}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    idx === safeIndex
                      ? "bg-[#0F172A] text-[#F59E0B]"
                      : "bg-white/75 text-[#0F172A] hover:bg-white"
                  }`}
                >
                  {exp.sigle} · {exp.periode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
