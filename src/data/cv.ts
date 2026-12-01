export interface MissionIndustrielle {
  id: string;
  code: string;
  titre: string;
  organisation: string;
  periode: string;
  categorie: string;
  role: string;
  resume: string;
  livrables: string[];
  outils: string[];
  schemaType: "convoyeur" | "gaines" | "blindages" | "transmission";
}

export interface ExperienceCV {
  periode: string;
  poste: string;
  organisation: string;
  sigle: string;
  missions: string[];
}

export interface FormationCV {
  periode: string;
  diplome: string;
  etablissement: string;
  details?: string;
}

export const CV_DATA = {
  identite: {
    nom: "Abdou Lahad Niang",
    prenom: "Abdou Lahad",
    nomFamille: "Niang",
    initiales: "ALN",
    titre: "Électromécanicien",
    specialite: "Conception mécanique CAO-DAO · Maintenance industrielle · Suivi de projets",
    telephone: "+221 77 758 39 76",
    telephoneHref: "tel:+221777583976",
    whatsappHref: "https://wa.me/221777583976",
    email: "niangabdoulahad499@gmail.com",
    localisation: "HLM Rufisque, Sénégal",
    badgeId: "ALN-EM-2026",
    bio: "Professionnel de formation en génie mécanique et systèmes automatisés, disposant d'une expérience en conception mécanique, maintenance industrielle et suivi de projets. Je souhaite mettre mes compétences au service de projets industriels ambitieux et contribuer à l'amélioration des performances et de la fiabilité des installations.",
  },
  missionsIndustrielles: [
    {
      id: "modelisation-3d-convoyeur",
      code: "01",
      titre: "Conception & Modélisation 3D d'Équipements Industriels",
      organisation: "Étude et Maintenance Industrielle (EMI)",
      periode: "2025 — Présent",
      categorie: "CAO-DAO · 3D",
      role: "Concepteur mécanique CAO-DAO",
      resume:
        "Modélisation 3D complète d'équipements de manutention industrielle (transporteur à bande et trémies) et préparation d'offres techniques et commerciales.",
      livrables: [
        "Conception et modélisation 3D de transporteur à bande et trémies industrielles",
        "Production des plans d'ensemble et de détail pour la fabrication et le montage",
        "Préparation d'offres techniques et commerciales adaptées aux cahiers des charges",
      ],
      outils: ["SolidWorks", "AutoCAD", "Microsoft Project", "Excel"],
      schemaType: "convoyeur",
    },
    {
      id: "rehabilitation-gaines-sococim",
      code: "02",
      titre: "Réhabilitation des Gaines Matières C3A & C3B — SOCOCIM",
      organisation: "EMI · Site industriel SOCOCIM",
      periode: "2025 — Présent",
      categorie: "Suivi de projets",
      role: "Superviseur & Suivi de travaux",
      resume:
        "Supervision et suivi technique des travaux de réhabilitation et de modification structurelle des gaines matières C3A et C3B en milieu cimentier.",
      livrables: [
        "Supervision terrain et coordination des interventions sur les gaines matières C3A et C3B",
        "Contrôle de conformité des modifications mécaniques et structurelles",
        "Suivi d'avancement et reporting technique auprès des équipes industrielles",
      ],
      outils: ["Tekla Structures", "AutoCAD", "Suivi de chantier"],
      schemaType: "gaines",
    },
    {
      id: "maintenance-gaine-opole-sococim",
      code: "03",
      titre: "Maintenance Aire Tangentielle & Contrôle des Blindages — SOCOCIM",
      organisation: "EMI · Site industriel SOCOCIM",
      periode: "2025 — Présent",
      categorie: "Maintenance & Inspection",
      role: "Chef d'équipe maintenance",
      resume:
        "Pilotage d'équipe pour la maintenance de l'aire tangentielle de la gaine d'Opole et campagne de mesures d'épaisseur des blindages pour le suivi d'usure.",
      livrables: [
        "Chef d'équipe des travaux de maintenance de l'aire tangentielle de la gaine d'Opole",
        "Mesures d'épaisseur des blindages des jupes de four, broyeurs et élévateurs",
        "Analyse du suivi de l'usure et planification des opérations de maintenance préventive",
      ],
      outils: ["Contrôle d'usure", "Maintenance industrielle", "Planification"],
      schemaType: "blindages",
    },
    {
      id: "maintenance-cableries-senegal",
      code: "04",
      titre: "Maintenance Industrielle & Systèmes de Transmission",
      organisation: "Les Câbleries du Sénégal",
      periode: "2022 — 2023",
      categorie: "Électromécanique",
      role: "Stagiaire en maintenance industrielle",
      resume:
        "Maintenance préventive et corrective des lignes industrielles, alignement de précision des moteurs électriques et interventions sur transmissions mécaniques.",
      livrables: [
        "Maintenance préventive et corrective des équipements de production industrielle",
        "Alignement mécanique de précision des moteurs électriques et transmissions par engrenages",
        "Câblage pneumatique et interventions sur engrenages, moteurs et réducteurs",
      ],
      outils: ["Alignement mécanique", "Câblage pneumatique", "Automatisme"],
      schemaType: "transmission",
    },
  ] satisfies MissionIndustrielle[],
  experiences: [
    {
      periode: "2025 — Présent",
      poste: "Concepteur mécanique CAO-DAO et suivi de projets",
      organisation: "Étude et Maintenance Industrielle (EMI)",
      sigle: "EMI",
      missions: [
        "Conception et modélisation 3D d'équipements industriels (transporteur à bande et trémies)",
        "Supervision et suivi des travaux de réhabilitation et de modification des gaines matières C3A et C3B à la SOCOCIM",
        "Chef d'équipe des travaux de maintenance de l'aire tangentielle de la gaine d'Opole à la SOCOCIM",
        "Réalisation des mesures d'épaisseur des blindages des jupes de four, des broyeurs et des élévateurs pour le suivi de l'usure et la planification de la maintenance",
        "Préparation d'offres techniques et commerciales",
      ],
    },
    {
      periode: "2024 — 2025",
      poste: "Formation complémentaire en conception et calcul de structures",
      organisation: "CCL (Centre de formation de compétences et leadership)",
      sigle: "CCL",
      missions: [
        "Certification en conception avancée de structures",
        "Formation sur ROBOT Structural Analysis et Tekla Structures",
      ],
    },
    {
      periode: "2022 — 2023",
      poste: "Stagiaire en maintenance industrielle",
      organisation: "Les Câbleries du Sénégal",
      sigle: "LCS",
      missions: [
        "Maintenance préventive et corrective des équipements industriels",
        "Réalisation de l'alignement mécanique des moteurs électriques et des systèmes de transmission par engrenages",
        "Câblage pneumatique",
        "Intervention sur les systèmes de transmission : engrenages, moteurs et réducteurs",
      ],
    },
  ] satisfies ExperienceCV[],
  formations: [
    {
      periode: "2025 — 2026",
      diplome: "Licence en génie mécanique et systèmes automatisés",
      etablissement: "ES",
    },
    {
      periode: "2024 — 2025",
      diplome: "Certification en conception avancée de structures",
      etablissement: "CCL (Centre de formation de compétences et leadership)",
      details: "ROBOT Structural Analysis & Tekla Structures",
    },
    {
      periode: "2023 — 2024",
      diplome: "Diplôme de Technicien Supérieur (DTS)",
      etablissement: "CEDT LE G15",
    },
    {
      periode: "2021 — 2022",
      diplome: "Baccalauréat S2",
      etablissement: "École privée Les Académiciens",
    },
  ] satisfies FormationCV[],
  competences: [
    { nom: "SolidWorks", categorie: "CAO / Modélisation 3D" },
    { nom: "AutoCAD", categorie: "DAO / Plans techniques" },
    { nom: "Tekla Structures", categorie: "Charpente & Structures" },
    { nom: "ROBOT Structural Analysis", categorie: "Calcul de structures" },
    { nom: "Automatisme", categorie: "Systèmes automatisés" },
    { nom: "Câblage hydraulique et pneumatique", categorie: "Électromécanique" },
    { nom: "Maintenance industrielle", categorie: "Préventive & Corrective" },
    { nom: "Microsoft Office", categorie: "Excel · Project · Word · PowerPoint" },
  ],
  langues: [
    { nom: "Français", niveau: "Avancé" },
    { nom: "Anglais", niveau: "Intermédiaire" },
    { nom: "Wolof", niveau: "Courant" },
  ],
  interets: ["Sport mécanique", "Spatial", "Électronique"],
};
