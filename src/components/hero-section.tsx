import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CV_DATA } from "@/data/cv";

export function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-[#EDEDE9] px-5 pt-28 pb-16 sm:px-8 lg:pt-44 lg:pb-24"
      aria-label="Présentation"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Colonne gauche : thèse forte + 2 CTA pilules (mint + forest green) */}
        <div className="animate-soft-rise lg:col-span-6">
          <h1 className="font-heading text-3xl leading-[1.12] font-semibold tracking-tight text-[#132529] sm:text-4xl lg:text-[42px]">
            <span className="text-[#115740]">{CV_DATA.identite.titre}</span>{" "}
            spécialisé en conception mécanique CAO-DAO, maintenance industrielle
            et suivi de projets pour des installations{" "}
            <span className="text-[#115740]">fiables et performantes</span>.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#132529]/75">
            {CV_DATA.identite.nom} — {CV_DATA.identite.localisation}. De la
            modélisation 3D (SolidWorks, AutoCAD, Tekla) jusqu&apos;à la
            supervision terrain en milieu industriel.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#missions"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#C7ECD9] px-6 text-sm font-semibold text-[#115740] transition-transform duration-200 hover:scale-[1.03]"
            >
              Voir mes missions
            </Link>

            <Link
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#115740] px-7 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(17,87,64,0.22)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#0D2B24]"
            >
              Me contacter
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Colonne droite : Visuel isométrique 3D CAO industriel sur fond pierre */}
        <div
          className="animate-soft-rise relative flex items-center justify-center lg:col-span-6"
          style={{ animationDelay: "100ms" }}
        >
          <div className="relative w-full max-w-xl">
            <svg
              viewBox="0 0 600 460"
              className="h-auto w-full drop-shadow-[0_28px_40px_rgba(19,37,41,0.14)]"
              role="img"
              aria-label="Illustration technique isométrique d'équipements industriels et convoyeur 3D"
            >
              {/* Base isométrique plateforme industrielle */}
              <polygon
                points="300,390 540,275 300,160 60,275"
                fill="#FFFFFF"
                stroke="#132529"
                strokeWidth="2"
              />
              <polygon
                points="60,275 300,390 300,418 60,303"
                fill="#132529"
              />
              <polygon
                points="540,275 300,390 300,418 540,303"
                fill="#115740"
              />

              {/* Grille isométrique légère sur la dalle */}
              <line x1="180" y1="217" x2="420" y2="332" stroke="#E2EFE5" strokeWidth="1.5" />
              <line x1="420" y1="217" x2="180" y2="332" stroke="#E2EFE5" strokeWidth="1.5" />

              {/* Bloc armoire d'automatisme / contrôle PLC (vert forêt) */}
              <polygon
                points="155,215 235,177 295,206 215,244"
                fill="#C7ECD9"
                stroke="#132529"
                strokeWidth="2"
              />
              <polygon
                points="155,215 215,244 215,325 155,296"
                fill="#115740"
                stroke="#132529"
                strokeWidth="2"
              />
              <polygon
                points="215,244 295,206 295,287 215,325"
                fill="#0D2B24"
                stroke="#132529"
                strokeWidth="2"
              />
              {/* Voyant lime PLC */}
              <circle cx="182" cy="252" r="6" fill="#C9FA8E" />
              <line x1="172" y1="274" x2="198" y2="286" stroke="#C7ECD9" strokeWidth="3" />
              <line x1="172" y1="288" x2="198" y2="300" stroke="#C7ECD9" strokeWidth="2" />

              {/* Trémie & Convoyeur 3D isométrique (réf. EMI) */}
              <polygon
                points="320,115 415,115 390,180 345,180"
                fill="#C9FA8E"
                stroke="#132529"
                strokeWidth="2"
              />
              <polygon
                points="320,115 345,180 330,192 308,128"
                fill="#115740"
                stroke="#132529"
                strokeWidth="2"
              />

              {/* Bande transporteuse inclinée */}
              <polygon
                points="290,260 475,172 505,188 320,276"
                fill="#132529"
                stroke="#132529"
                strokeWidth="2"
              />
              <polygon
                points="290,260 320,276 320,295 290,279"
                fill="#115740"
              />
              <polygon
                points="320,276 505,188 505,207 320,295"
                fill="#C7ECD9"
                stroke="#132529"
                strokeWidth="1.5"
              />

              {/* Rouleaux / engrenages */}
              <circle cx="330" cy="285" r="10" fill="#132529" stroke="#C9FA8E" strokeWidth="2.5" />
              <circle cx="405" cy="249" r="9" fill="#132529" stroke="#C9FA8E" strokeWidth="2.5" />
              <circle cx="480" cy="212" r="10" fill="#132529" stroke="#C9FA8E" strokeWidth="2.5" />

              {/* Pastilles flottantes techniques */}
              <rect x="64" y="96" width="152" height="36" rx="18" fill="#FFFFFF" stroke="#132529" strokeWidth="1.2" />
              <circle cx="84" cy="114" r="5" fill="#115740" />
              <text x="98" y="119" fill="#132529" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                SolidWorks · 3D
              </text>

              <rect x="404" y="64" width="144" height="36" rx="18" fill="#115740" />
              <circle cx="424" cy="82" r="5" fill="#C9FA8E" />
              <text x="438" y="87" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="sans-serif">
                Tekla &amp; AutoCAD
              </text>

              <rect x="372" y="346" width="176" height="36" rx="18" fill="#C9FA8E" />
              <text x="460" y="369" textAnchor="middle" fill="#132529" fontSize="12" fontWeight="700" fontFamily="sans-serif">
                EMI · SOCOCIM · SN
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
