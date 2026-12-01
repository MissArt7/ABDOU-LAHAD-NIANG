import { GraduationCap, Globe, Cpu, MapPin, Phone, Mail } from "lucide-react";
import { CV_DATA } from "@/data/cv";

export function ProfileSection() {
  return (
    <section
      id="profil"
      className="bg-white px-5 py-20 sm:px-8 lg:py-28"
      aria-labelledby="profil-titre"
    >
      <div className="mx-auto max-w-6xl">
        {/* En-tête centré avec badge 2026 (signature Section 5 renoenergie.ca) */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#0F172A] px-4 py-1 text-xs font-semibold tracking-[0.12em] text-[#F59E0B]">
            2026
          </span>
          <h2
            id="profil-titre"
            className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl"
          >
            Formation, compétences &amp;{" "}
            <span className="text-[#1D4E89]">engagement technique</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#0F172A]/70 sm:text-base">
            {CV_DATA.identite.bio}
          </p>
        </div>

        {/* Split 2 colonnes asymétrique */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Colonne gauche : Carte profil + Langues + Centres d'intérêt */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-[#F3F5F8] p-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#1D4E89] font-heading text-base font-bold text-[#F59E0B]">
                  {CV_DATA.identite.initiales}
                </span>
                <span className="rounded-full bg-[#1D4E89] px-3.5 py-1 text-xs font-semibold text-white">
                  {CV_DATA.identite.titre}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-semibold text-[#0F172A]">
                {CV_DATA.identite.nom}
              </h3>

              <div className="mt-5 space-y-2.5 text-sm text-[#0F172A]/80">
                <p className="flex items-center gap-2.5">
                  <MapPin className="size-4 text-[#1D4E89]" />
                  {CV_DATA.identite.localisation}
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="size-4 text-[#1D4E89]" />
                  {CV_DATA.identite.telephone}
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="size-4 text-[#1D4E89]" />
                  {CV_DATA.identite.email}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#E4ECF5] p-6">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1D4E89] uppercase">
                  <Globe className="size-4" />
                  Langues
                </div>
                <ul className="space-y-2 text-sm">
                  {CV_DATA.langues.map((l) => (
                    <li
                      key={l.nom}
                      className="flex items-center justify-between"
                    >
                      <span className="font-medium text-[#0F172A]">
                        {l.nom}
                      </span>
                      <span className="text-xs text-[#1D4E89]">{l.niveau}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F3F5F8] p-6">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#1D4E89] uppercase">
                  <Cpu className="size-4" />
                  Intérêts
                </div>
                <div className="flex flex-wrap gap-2">
                  {CV_DATA.interets.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#0F172A]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite : Éducation & Compétences */}
          <div className="space-y-10 lg:col-span-7">
            <div>
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#1D4E89] uppercase">
                <GraduationCap className="size-4" />
                Éducation &amp; Certifications
              </div>
              <div className="space-y-3">
                {CV_DATA.formations.map((f) => (
                  <div
                    key={`${f.periode}-${f.diplome}`}
                    className="flex flex-col justify-between gap-2 rounded-2xl border border-[#0F172A]/10 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-heading text-base font-semibold text-[#0F172A]">
                        {f.diplome}
                      </p>
                      <p className="mt-0.5 text-xs text-[#0F172A]/65">
                        {f.etablissement}
                        {f.details ? ` · ${f.details}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 self-start rounded-full bg-[#E4ECF5] px-3 py-1 text-xs font-semibold text-[#1D4E89] sm:self-center">
                      {f.periode}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div id="competences">
              <p className="mb-4 text-xs font-semibold tracking-[0.12em] text-[#1D4E89] uppercase">
                Compétences &amp; Outils maîtrisés
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CV_DATA.competences.map((comp) => (
                  <div
                    key={comp.nom}
                    className="rounded-xl bg-[#F3F5F8] p-4 transition-colors hover:bg-[#E4ECF5]"
                  >
                    <p className="font-heading text-sm font-semibold text-[#0F172A]">
                      {comp.nom}
                    </p>
                    <p className="mt-0.5 text-xs text-[#0F172A]/65">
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
