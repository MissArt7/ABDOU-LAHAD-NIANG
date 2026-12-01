import { GraduationCap, Globe, Cpu } from "lucide-react";
import { CV_DATA } from "@/data/cv";

export function AboutSection() {
  return (
    <section
      id="parcours"
      className="border-t border-[#E2E6EC] bg-white px-5 py-20 sm:px-8 lg:py-28"
      aria-labelledby="parcours-titre"
    >
      <div className="mx-auto max-w-6xl">
        {/* Grille asymétrique 4fr : 3fr avec colonne gauche sticky sur desktop */}
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[4fr_3fr] lg:gap-16">
          {/* Colonne gauche (4fr) — sticky sur desktop */}
          <div className="space-y-10 lg:sticky lg:top-24">
            <div className="cad-grid chamfer border border-[#E2E6EC] bg-[#FAFAFA] p-8">
              <div className="mb-6 flex items-center justify-between font-mono text-[11px] text-[#5B6574] uppercase">
                <span>PROFIL TECHNIQUE</span>
                <span>{CV_DATA.identite.localisation}</span>
              </div>
              <p className="text-2xl font-semibold tracking-tight text-[#14181F] sm:text-3xl">
                {CV_DATA.identite.nom}
              </p>
              <p className="mt-1 font-mono text-xs font-semibold tracking-[0.1em] text-[#D97706] uppercase">
                {CV_DATA.identite.titre}
              </p>
              <p className="mt-5 text-[15px] leading-relaxed text-[#5B6574]">
                {CV_DATA.identite.bio}
              </p>
            </div>

            {/* Éducation & Certifications */}
            <div>
              <div className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-[#5B6574] uppercase">
                <GraduationCap className="size-4 text-[#D97706]" />
                Éducation &amp; Certifications
              </div>
              <div className="divide-y divide-[#E2E6EC] border-y border-[#E2E6EC]">
                {CV_DATA.formations.map((f) => (
                  <div
                    key={`${f.periode}-${f.diplome}`}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-[15px] font-medium text-[#14181F]">
                        {f.diplome}
                      </p>
                      <p className="text-xs text-[#5B6574]">
                        {f.etablissement}
                        {f.details ? ` · ${f.details}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-[#5B6574]">
                      {f.periode}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Langues & Centres d'intérêt */}
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-[#5B6574] uppercase">
                  <Globe className="size-4 text-[#D97706]" />
                  Langues
                </div>
                <ul className="space-y-2 text-sm">
                  {CV_DATA.langues.map((lang) => (
                    <li
                      key={lang.nom}
                      className="flex items-center justify-between border-b border-[#E2E6EC] pb-2"
                    >
                      <span className="font-medium text-[#14181F]">
                        {lang.nom}
                      </span>
                      <span className="font-mono text-xs text-[#5B6574]">
                        {lang.niveau}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] text-[#5B6574] uppercase">
                  <Cpu className="size-4 text-[#D97706]" />
                  Centres d&apos;intérêt
                </div>
                <div className="flex flex-wrap gap-2">
                  {CV_DATA.interets.map((interet) => (
                    <span
                      key={interet}
                      className="chamfer-sm bg-[#F1F3F5] px-3 py-1.5 font-mono text-xs font-medium text-[#14181F]"
                    >
                      {interet}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite (3fr) : Expériences timeline + Compétences */}
          <div className="space-y-12">
            <div>
              <p className="mb-2 font-mono text-xs tracking-[0.14em] text-[#D97706] uppercase">
                02 — Parcours professionnel
              </p>
              <h2
                id="parcours-titre"
                className="mb-8 text-2xl font-semibold tracking-tight text-[#14181F]"
              >
                Expériences
              </h2>

              <div className="space-y-8">
                {CV_DATA.experiences.map((exp) => (
                  <div
                    key={`${exp.periode}-${exp.organisation}`}
                    className="border-l border-[#E2E6EC] pl-5"
                  >
                    <div className="mb-2 flex items-center gap-2.5">
                      <span className="flex size-6 items-center justify-center rounded-[5px] bg-[#14181F] font-mono text-[10px] font-bold text-[#D97706]">
                        {exp.sigle}
                      </span>
                      <span className="font-mono text-xs text-[#5B6574]">
                        {exp.periode}
                      </span>
                    </div>
                    <h3 className="text-[16px] font-semibold text-[#14181F]">
                      {exp.poste}
                    </h3>
                    <p className="mb-3 text-xs font-medium text-[#5B6574]">
                      {exp.organisation}
                    </p>
                    <ul className="space-y-1.5 text-[14px] leading-relaxed text-[#5B6574]">
                      {exp.missions.map((m) => (
                        <li key={m} className="flex items-start gap-2">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-[#D97706]" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Compétences */}
            <div id="competences" className="border-t border-[#E2E6EC] pt-10">
              <p className="mb-2 font-mono text-xs tracking-[0.14em] text-[#D97706] uppercase">
                03 — Compétences techniques
              </p>
              <h2 className="mb-6 text-2xl font-semibold tracking-tight text-[#14181F]">
                Outils &amp; Savoir-faire
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CV_DATA.competences.map((comp, idx) => (
                  <div
                    key={comp.nom}
                    className="group border border-[#E2E6EC] bg-[#FAFAFA] p-4 transition-colors hover:border-[#D97706] hover:bg-white"
                  >
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold text-[#D97706]">
                        0{idx + 1}
                      </span>
                      <span className="size-1.5 rounded-full bg-[#E2E6EC] transition-colors group-hover:bg-[#D97706]" />
                    </div>
                    <p className="text-sm font-semibold text-[#14181F]">
                      {comp.nom}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#5B6574]">
                      {comp.categorie}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
