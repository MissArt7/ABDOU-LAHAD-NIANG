import { Box, Building2, Wrench, Cpu } from "lucide-react";

const PILLARS = [
  {
    icon: Box,
    description:
      "Modélisation 3D d'équipements industriels, transporteurs à bande, trémies et plans d'exécution.",
    title: "Conception & Modélisation CAO-DAO",
    bg: "bg-[#F4F4F3]",
    text: "text-[#132529]",
    muted: "text-[#132529]/70",
    iconColor: "text-[#115740]",
  },
  {
    icon: Building2,
    description:
      "Calcul et conception avancée de structures métalliques sur Tekla Structures et ROBOT Structural Analysis.",
    title: "Structures & Calcul Technique",
    bg: "bg-[#115740]",
    text: "text-white",
    muted: "text-white/80",
    iconColor: "text-[#C9FA8E]",
  },
  {
    icon: Wrench,
    description:
      "Maintenance préventive et corrective, alignement de moteurs, contrôle d'usure des blindages.",
    title: "Maintenance & Fiabilité Industrielle",
    bg: "bg-[#C7ECD9]",
    text: "text-[#132529]",
    muted: "text-[#132529]/75",
    iconColor: "text-[#115740]",
  },
  {
    icon: Cpu,
    description:
      "Systèmes automatisés, câblage hydraulique et pneumatique, interventions sur transmissions et réducteurs.",
    title: "Automatisme & Électromécanique",
    bg: "bg-[#C9FA8E]",
    text: "text-[#132529]",
    muted: "text-[#132529]/75",
    iconColor: "text-[#115740]",
  },
];

export function PillarsSection() {
  return (
    <section
      id="expertises"
      className="bg-white px-5 py-16 sm:px-8 lg:py-24"
      aria-labelledby="expertises-titre"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2
            id="expertises-titre"
            className="font-heading text-3xl font-semibold tracking-tight text-[#132529] sm:text-4xl"
          >
            Quatre piliers au service de{" "}
            <span className="text-[#115740]">vos installations</span>
          </h2>
          <p className="max-w-xs text-sm text-[#132529]/65">
            Un profil complet combinant bureau d&apos;études 3D et intervention
            terrain.
          </p>
        </div>

        {/* 4 cartes hautes color-blocked inspirées directement de Section 2 renoenergie.ca */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, description, title, bg, text, muted, iconColor }) => (
            <div
              key={title}
              className={`flex min-h-[340px] flex-col justify-between rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1 lg:min-h-[430px] ${bg} ${text}`}
            >
              <div>
                <Icon className={`mb-5 size-8 ${iconColor}`} strokeWidth={1.6} />
                <p className={`text-sm leading-relaxed ${muted}`}>
                  {description}
                </p>
              </div>

              <h3 className="mt-12 font-heading text-2xl leading-[1.15] font-semibold tracking-tight">
                {title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
