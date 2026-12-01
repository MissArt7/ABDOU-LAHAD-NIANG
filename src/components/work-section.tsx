"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Cog,
  Layers,
  Shield,
  Gauge,
} from "lucide-react";
import { CV_DATA, type MissionIndustrielle } from "@/data/cv";

function BlueprintSchematic({
  type,
  code,
}: {
  type: MissionIndustrielle["schemaType"];
  code: string;
}) {
  return (
    <div className="group/plan relative flex aspect-[16/7] w-full items-center justify-center overflow-hidden rounded-sm border border-[#E2E6EC] bg-[#14181F] p-6 text-white">
      {/* Grille millimétrée CAO */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94A3B8 1px, transparent 1px), linear-gradient(to bottom, #94A3B8 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Repères de visée techniques aux coins */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 font-mono text-[10px] text-white/35"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] text-white/35"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 font-mono text-[10px] text-white/40 uppercase"
      >
        ISO 128
      </span>

      {/* Cartouche technique haut-gauche */}
      <div className="absolute top-3.5 left-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-white/65 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
        PLAN REF. ALN-{code} · ÉCHELLE 1:10
      </div>

      {/* Schéma vectoriel spécifique à chaque mission */}
      {type === "convoyeur" && (
        <svg
          viewBox="0 0 640 220"
          className="relative z-10 h-full w-full max-w-xl transition-transform duration-500 group-hover/plan:scale-[1.02]"
        >
          <polygon
            points="90,35 210,35 175,110 125,110"
            fill="none"
            stroke="#D97706"
            strokeWidth="2"
          />
          <line x1="90" y1="35" x2="210" y2="35" stroke="#F8FAFC" strokeWidth="2.5" />
          <line x1="120" y1="125" x2="540" y2="125" stroke="#F8FAFC" strokeWidth="2.5" />
          <line x1="120" y1="155" x2="540" y2="155" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="6 4" />
          <circle cx="120" cy="140" r="15" fill="none" stroke="#D97706" strokeWidth="2" />
          <circle cx="540" cy="140" r="15" fill="none" stroke="#D97706" strokeWidth="2" />
          {[200, 280, 360, 440].map((cx) => (
            <circle key={cx} cx={cx} cy="140" r="6" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
          ))}
          <line x1="120" y1="185" x2="540" y2="185" stroke="#64748B" strokeWidth="1" />
          <text x="330" y="202" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            TRANSPORTEUR À BANDE &amp; TRÉMIE — MODÉLISATION 3D
          </text>
        </svg>
      )}

      {type === "gaines" && (
        <svg
          viewBox="0 0 640 220"
          className="relative z-10 h-full w-full max-w-xl transition-transform duration-500 group-hover/plan:scale-[1.02]"
        >
          <rect x="110" y="40" width="160" height="115" fill="none" stroke="#F8FAFC" strokeWidth="2" />
          <line x1="110" y1="40" x2="270" y2="155" stroke="#D97706" strokeWidth="1.5" strokeDasharray="5 5" />
          <text x="190" y="102" textAnchor="middle" fill="#D97706" fontSize="14" fontFamily="monospace" fontWeight="bold">
            GAINE C3A
          </text>
          <rect x="370" y="40" width="160" height="115" fill="none" stroke="#F8FAFC" strokeWidth="2" />
          <line x1="370" y1="40" x2="530" y2="155" stroke="#D97706" strokeWidth="1.5" strokeDasharray="5 5" />
          <text x="450" y="102" textAnchor="middle" fill="#D97706" fontSize="14" fontFamily="monospace" fontWeight="bold">
            GAINE C3B
          </text>
          <line x1="270" y1="98" x2="370" y2="98" stroke="#94A3B8" strokeWidth="2" />
          <text x="320" y="195" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            RÉHABILITATION &amp; MODIFICATION STRUCTURELLE — SOCOCIM
          </text>
        </svg>
      )}

      {type === "blindages" && (
        <svg
          viewBox="0 0 640 220"
          className="relative z-10 h-full w-full max-w-xl transition-transform duration-500 group-hover/plan:scale-[1.02]"
        >
          <circle cx="210" cy="105" r="68" fill="none" stroke="#F8FAFC" strokeWidth="2.5" />
          <circle cx="210" cy="105" r="52" fill="none" stroke="#D97706" strokeWidth="3" strokeDasharray="10 6" />
          <line x1="210" y1="25" x2="210" y2="185" stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="130" y1="105" x2="290" y2="105" stroke="#64748B" strokeWidth="1" strokeDasharray="4 4" />
          <rect x="340" y="45" width="210" height="120" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="360" y="75" fill="#D97706" fontSize="11" fontFamily="monospace">
            CONTRÔLE D&apos;USURE
          </text>
          <text x="360" y="100" fill="#F8FAFC" fontSize="11" fontFamily="monospace">
            • Jupes de four
          </text>
          <text x="360" y="122" fill="#F8FAFC" fontSize="11" fontFamily="monospace">
            • Broyeurs &amp; Élévateurs
          </text>
          <text x="360" y="144" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            • Aire tangentielle Opole
          </text>
        </svg>
      )}

      {type === "transmission" && (
        <svg
          viewBox="0 0 640 220"
          className="relative z-10 h-full w-full max-w-xl transition-transform duration-500 group-hover/plan:scale-[1.02]"
        >
          <rect x="95" y="65" width="140" height="80" fill="none" stroke="#F8FAFC" strokeWidth="2" />
          <text x="165" y="110" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontFamily="monospace">
            MOTEUR
          </text>
          <line x1="235" y1="105" x2="365" y2="105" stroke="#D97706" strokeWidth="3" />
          <rect x="285" y="88" width="30" height="34" fill="none" stroke="#D97706" strokeWidth="2" />
          <circle cx="430" cy="105" r="44" fill="none" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="8 5" />
          <circle cx="430" cy="105" r="18" fill="none" stroke="#D97706" strokeWidth="2" />
          <text x="320" y="190" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">
            ALIGNEMENT MÉCANIQUE · ENGRENAGES · CÂBLAGE PNEUMATIQUE
          </text>
        </svg>
      )}
    </div>
  );
}

const ICONS = {
  convoyeur: Layers,
  gaines: Shield,
  blindages: Gauge,
  transmission: Cog,
};

function MissionCard({ mission }: { mission: MissionIndustrielle }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICONS[mission.schemaType];

  return (
    <article className="border-t border-[#E2E6EC] pt-10 pb-14 first:border-t-0 first:pt-0">
      <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-start">
        <div className="flex items-start gap-4">
          <div className="chamfer-sm flex size-12 shrink-0 items-center justify-center bg-[#14181F] text-[#D97706]">
            <Icon className="size-5" strokeWidth={1.75} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[17px] font-semibold tracking-tight text-[#14181F]">
                {mission.titre}
              </h3>
              <span className="rounded-sm bg-[#F1F3F5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#5B6574]">
                {mission.categorie}
              </span>
            </div>
            <p className="mt-1 font-mono text-xs text-[#5B6574]">
              {mission.organisation} · {mission.periode}
            </p>
          </div>
        </div>

        <p className="text-[15px] leading-relaxed text-[#5B6574] md:max-w-md md:text-right">
          {mission.resume}
        </p>
      </div>

      <BlueprintSchematic type={mission.schemaType} code={mission.code} />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {mission.outils.map((outil) => (
            <span
              key={outil}
              className="border border-[#E2E6EC] bg-white px-2.5 py-1 font-mono text-[11px] text-[#14181F]"
            >
              {outil}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.06em] text-[#14181F] uppercase transition-colors hover:text-[#D97706]"
        >
          {expanded ? "Masquer les détails" : "Voir les livrables"}
          {expanded ? (
            <ChevronUp className="size-4" />
          ) : (
            <ChevronDown className="size-4" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="mt-5 border-l-2 border-[#D97706] bg-white p-5">
          <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#5B6574] uppercase">
            Rôle : {mission.role}
          </p>
          <ul className="space-y-2">
            {mission.livrables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#14181F]"
              >
                <Check
                  className="mt-0.5 size-4 shrink-0 text-[#D97706]"
                  strokeWidth={2}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export function WorkSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Toutes");

  const categories = [
    "Toutes",
    ...Array.from(
      new Set(CV_DATA.missionsIndustrielles.map((m) => m.categorie))
    ),
  ];

  const filtered =
    selectedCategory === "Toutes"
      ? CV_DATA.missionsIndustrielles
      : CV_DATA.missionsIndustrielles.filter(
          (m) => m.categorie === selectedCategory
        );

  return (
    <section
      id="realisations"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28"
      aria-labelledby="realisations-titre"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E2E6EC] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 font-mono text-xs tracking-[0.14em] text-[#D97706] uppercase">
            01 — Projets &amp; Missions Industrielles
          </p>
          <h2
            id="realisations-titre"
            className="text-2xl font-semibold tracking-tight text-[#14181F] sm:text-3xl"
          >
            Interventions &amp; Conception CAO-DAO
          </h2>
        </div>
        <p className="font-mono text-xs text-[#5B6574]">
          EMI · SOCOCIM · Les Câbleries du Sénégal
        </p>
      </div>

      {/* Filtres chanfreinés par domaine */}
      <div className="mb-12 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`chamfer-sm cursor-pointer px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                active
                  ? "bg-[#14181F] text-white"
                  : "border border-[#E2E6EC] bg-white text-[#5B6574] hover:border-[#D97706] hover:text-[#14181F]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div>
        {filtered.map((mission) => (
          <MissionCard key={mission.id} mission={mission} />
        ))}
      </div>
    </section>
  );
}
