import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/admin-guard";
import { CV_DATA } from "@/data/cv";

export interface DbProfil {
  id: string;
  nom: string;
  titre: string;
  specialite: string;
  bio: string;
  telephone: string;
  email: string;
  localisation: string;
  photo_url: string | null;
  cv_url: string | null;
}

export interface DbMission {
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
  ordre: number;
  est_publie: boolean;
}

export interface DbExperience {
  id: string;
  periode: string;
  poste: string;
  organisation: string;
  sigle: string;
  missions: string[];
  ordre: number;
  est_publie: boolean;
}

export interface DbFormation {
  id: string;
  periode: string;
  diplome: string;
  etablissement: string;
  details: string | null;
  ordre: number;
  est_publie: boolean;
}

export interface DbCompetence {
  id: string;
  nom: string;
  categorie: string;
  ordre: number;
  est_publie: boolean;
}

export interface DbMessage {
  id: string;
  nom: string;
  email: string;
  objet: string;
  message: string;
  est_lu: boolean;
  created_at: string;
}

const FALLBACK_PROFIL: DbProfil = {
  id: "fallback",
  nom: CV_DATA.identite.nom,
  titre: CV_DATA.identite.titre,
  specialite: CV_DATA.identite.specialite,
  bio: CV_DATA.identite.bio,
  telephone: CV_DATA.identite.telephone,
  email: CV_DATA.identite.email,
  localisation: CV_DATA.identite.localisation,
  photo_url: null,
  cv_url: null,
};

export async function getPublicPortfolioData() {
  if (!isSupabaseConfigured()) {
    return {
      profil: FALLBACK_PROFIL,
      missions: CV_DATA.missionsIndustrielles.map((m, i) => ({
        ...m,
        ordre: i,
        est_publie: true,
      })) as DbMission[],
      experiences: CV_DATA.experiences.map((e, i) => ({
        ...e,
        id: `exp-${i}`,
        ordre: i,
        est_publie: true,
      })) as DbExperience[],
      formations: CV_DATA.formations.map((f, i) => ({
        ...f,
        id: `form-${i}`,
        details: f.details ?? null,
        ordre: i,
        est_publie: true,
      })) as DbFormation[],
      competences: CV_DATA.competences.map((c, i) => ({
        ...c,
        id: `comp-${i}`,
        ordre: i,
        est_publie: true,
      })) as DbCompetence[],
    };
  }

  try {
    const supabase = await createClient();
    const [profilRes, missionsRes, expRes, formRes, compRes] =
      await Promise.all([
        supabase.from("profil").select("*").maybeSingle(),
        supabase
          .from("missions")
          .select("*")
          .eq("est_publie", true)
          .order("ordre", { ascending: true }),
        supabase
          .from("experiences")
          .select("*")
          .eq("est_publie", true)
          .order("ordre", { ascending: true }),
        supabase
          .from("formations")
          .select("*")
          .eq("est_publie", true)
          .order("ordre", { ascending: true }),
        supabase
          .from("competences")
          .select("*")
          .eq("est_publie", true)
          .order("ordre", { ascending: true }),
      ]);

    const missions = (missionsRes.data as DbMission[] | null) ?? [];
    const experiences = (expRes.data as DbExperience[] | null) ?? [];
    const formations = (formRes.data as DbFormation[] | null) ?? [];
    const competences = (compRes.data as DbCompetence[] | null) ?? [];

    return {
      profil: (profilRes.data as DbProfil | null) ?? FALLBACK_PROFIL,
      missions:
        missions.length > 0
          ? missions
          : (CV_DATA.missionsIndustrielles.map((m, i) => ({
              ...m,
              ordre: i,
              est_publie: true,
            })) as DbMission[]),
      experiences:
        experiences.length > 0
          ? experiences
          : (CV_DATA.experiences.map((e, i) => ({
              ...e,
              id: `exp-${i}`,
              ordre: i,
              est_publie: true,
            })) as DbExperience[]),
      formations:
        formations.length > 0
          ? formations
          : (CV_DATA.formations.map((f, i) => ({
              ...f,
              id: `form-${i}`,
              details: f.details ?? null,
              ordre: i,
              est_publie: true,
            })) as DbFormation[]),
      competences:
        competences.length > 0
          ? competences
          : (CV_DATA.competences.map((c, i) => ({
              ...c,
              id: `comp-${i}`,
              ordre: i,
              est_publie: true,
            })) as DbCompetence[]),
    };
  } catch {
    return {
      profil: FALLBACK_PROFIL,
      missions: CV_DATA.missionsIndustrielles.map((m, i) => ({
        ...m,
        ordre: i,
        est_publie: true,
      })) as DbMission[],
      experiences: CV_DATA.experiences.map((e, i) => ({
        ...e,
        id: `exp-${i}`,
        ordre: i,
        est_publie: true,
      })) as DbExperience[],
      formations: CV_DATA.formations.map((f, i) => ({
        ...f,
        id: `form-${i}`,
        details: f.details ?? null,
        ordre: i,
        est_publie: true,
      })) as DbFormation[],
      competences: CV_DATA.competences.map((c, i) => ({
        ...c,
        id: `comp-${i}`,
        ordre: i,
        est_publie: true,
      })) as DbCompetence[],
    };
  }
}

export async function getAdminData() {
  if (!isSupabaseConfigured()) {
    return {
      profil: FALLBACK_PROFIL,
      missions: [] as DbMission[],
      experiences: [] as DbExperience[],
      formations: [] as DbFormation[],
      competences: [] as DbCompetence[],
      messages: [] as DbMessage[],
    };
  }

  const supabase = await createClient();
  const [profilRes, missionsRes, expRes, formRes, compRes, msgRes] =
    await Promise.all([
      supabase.from("profil").select("*").maybeSingle(),
      supabase.from("missions").select("*").order("ordre", { ascending: true }),
      supabase
        .from("experiences")
        .select("*")
        .order("ordre", { ascending: true }),
      supabase
        .from("formations")
        .select("*")
        .order("ordre", { ascending: true }),
      supabase
        .from("competences")
        .select("*")
        .order("ordre", { ascending: true }),
      supabase
        .from("messages")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

  return {
    profil: (profilRes.data as DbProfil | null) ?? FALLBACK_PROFIL,
    missions: (missionsRes.data as DbMission[] | null) ?? [],
    experiences: (expRes.data as DbExperience[] | null) ?? [],
    formations: (formRes.data as DbFormation[] | null) ?? [],
    competences: (compRes.data as DbCompetence[] | null) ?? [],
    messages: (msgRes.data as DbMessage[] | null) ?? [],
  };
}
