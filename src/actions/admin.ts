"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/admin-guard";

export interface ActionState {
  status: "idle" | "success" | "error";
  message?: string;
}

function splitLines(val: string): string[] {
  return val
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function splitTags(val: string): string[] {
  return val
    .split(/,|\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

// --- PROFIL ---
const profilSchema = z.object({
  nom: z.string().trim().min(2).max(120),
  titre: z.string().trim().min(2).max(120),
  specialite: z.string().trim().min(2).max(250),
  bio: z.string().trim().min(10).max(2500),
  telephone: z.string().trim().min(6).max(40),
  email: z.string().trim().email(),
  localisation: z.string().trim().min(2).max(120),
});

export async function updateProfilAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const parsed = profilSchema.safeParse({
    nom: String(formData.get("nom") ?? ""),
    titre: String(formData.get("titre") ?? ""),
    specialite: String(formData.get("specialite") ?? ""),
    bio: String(formData.get("bio") ?? ""),
    telephone: String(formData.get("telephone") ?? ""),
    email: String(formData.get("email") ?? ""),
    localisation: String(formData.get("localisation") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Champs invalides.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profil")
    .update(parsed.data)
    .eq("singleton_key", true);

  if (error) {
    return { status: "error", message: "Erreur lors de l'enregistrement." };
  }

  revalidatePath("/");
  revalidatePath("/admin/profil");
  return { status: "success", message: "Profil mis à jour avec succès." };
}

export async function saveProfilMediaUrlAction(
  field: "photo_url" | "cv_url",
  url: string | null
): Promise<ActionState> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase
    .from("profil")
    .update({ [field]: url })
    .eq("singleton_key", true);

  if (error) {
    return { status: "error", message: "Erreur lors de la mise à jour." };
  }

  revalidatePath("/");
  revalidatePath("/admin/profil");
  return {
    status: "success",
    message: url
      ? field === "cv_url"
        ? "CV PDF enregistré."
        : "Photo enregistrée."
      : "Fichier retiré.",
  };
}

// --- MISSIONS ---
const missionSchema = z.object({
  code: z.string().trim().min(1).max(10),
  titre: z.string().trim().min(2).max(200),
  organisation: z.string().trim().min(2).max(200),
  periode: z.string().trim().min(2).max(80),
  categorie: z.string().trim().min(2).max(80),
  role: z.string().trim().min(2).max(120),
  resume: z.string().trim().min(10).max(1000),
  livrables: z.array(z.string()).default([]),
  outils: z.array(z.string()).default([]),
  ordre: z.number().int().min(0).default(0),
  est_publie: z.boolean().default(true),
});

export async function saveMissionAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const parsed = missionSchema.safeParse({
    code: String(formData.get("code") ?? "01"),
    titre: String(formData.get("titre") ?? ""),
    organisation: String(formData.get("organisation") ?? ""),
    periode: String(formData.get("periode") ?? ""),
    categorie: String(formData.get("categorie") ?? ""),
    role: String(formData.get("role") ?? ""),
    resume: String(formData.get("resume") ?? ""),
    livrables: splitLines(String(formData.get("livrables") ?? "")),
    outils: splitTags(String(formData.get("outils") ?? "")),
    ordre: Number(formData.get("ordre") ?? 0) || 0,
    est_publie: formData.get("est_publie") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Champs invalides.",
    };
  }

  const supabase = await createClient();
  const { error } = id
    ? await supabase.from("missions").update(parsed.data).eq("id", id)
    : await supabase.from("missions").insert(parsed.data);

  if (error) {
    return { status: "error", message: "Erreur lors de l'enregistrement." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/missions");
  return { status: "success", message: id ? "Mission modifiée." : "Mission ajoutée." };
}

export async function deleteMissionAction(id: string) {
  await requireAdmin();
  const supabase = await createClient();
  await supabase.from("missions").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/missions");
}

// --- EXPÉRIENCES ---
const expSchema = z.object({
  periode: z.string().trim().min(2).max(80),
  poste: z.string().trim().min(2).max(200),
  organisation: z.string().trim().min(2).max(200),
  sigle: z.string().trim().min(1).max(10),
  missions: z.array(z.string()).default([]),
  ordre: z.number().int().min(0).default(0),
  est_publie: z.boolean().default(true),
});

export async function saveExperienceAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const parsed = expSchema.safeParse({
    periode: String(formData.get("periode") ?? ""),
    poste: String(formData.get("poste") ?? ""),
    organisation: String(formData.get("organisation") ?? ""),
    sigle: String(formData.get("sigle") ?? "IND").toUpperCase(),
    missions: splitLines(String(formData.get("missions") ?? "")),
    ordre: Number(formData.get("ordre") ?? 0) || 0,
    est_publie: formData.get("est_publie") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Champs invalides.",
    };
  }

  const supabase = await createClient();
  const { error } = id
    ? await supabase.from("experiences").update(parsed.data).eq("id", id)
    : await supabase.from("experiences").insert(parsed.data);

  if (error) {
    return { status: "error", message: "Erreur lors de l'enregistrement." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/experiences");
  return { status: "success", message: id ? "Expérience modifiée." : "Expérience ajoutée." };
}

export async function deleteExperienceAction(id: string) {
  await requireAdmin();
  const supabase = await createClient();
  await supabase.from("experiences").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/experiences");
}

// --- FORMATIONS ---
const formationSchema = z.object({
  periode: z.string().trim().min(2).max(60),
  diplome: z.string().trim().min(2).max(200),
  etablissement: z.string().trim().min(2).max(200),
  details: z.string().trim().max(300).optional().nullable(),
  ordre: z.number().int().min(0).default(0),
  est_publie: z.boolean().default(true),
});

export async function saveFormationAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const parsed = formationSchema.safeParse({
    periode: String(formData.get("periode") ?? ""),
    diplome: String(formData.get("diplome") ?? ""),
    etablissement: String(formData.get("etablissement") ?? ""),
    details: String(formData.get("details") ?? "") || null,
    ordre: Number(formData.get("ordre") ?? 0) || 0,
    est_publie: formData.get("est_publie") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Champs invalides.",
    };
  }

  const supabase = await createClient();
  const { error } = id
    ? await supabase.from("formations").update(parsed.data).eq("id", id)
    : await supabase.from("formations").insert(parsed.data);

  if (error) {
    return { status: "error", message: "Erreur lors de l'enregistrement." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/formations");
  return { status: "success", message: id ? "Formation modifiée." : "Formation ajoutée." };
}

export async function deleteFormationAction(id: string) {
  await requireAdmin();
  const supabase = await createClient();
  await supabase.from("formations").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/formations");
}

// --- COMPÉTENCES ---
const competenceSchema = z.object({
  nom: z.string().trim().min(2).max(120),
  categorie: z.string().trim().min(2).max(120),
  ordre: z.number().int().min(0).default(0),
  est_publie: z.boolean().default(true),
});

export async function saveCompetenceAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "").trim();
  const parsed = competenceSchema.safeParse({
    nom: String(formData.get("nom") ?? ""),
    categorie: String(formData.get("categorie") ?? ""),
    ordre: Number(formData.get("ordre") ?? 0) || 0,
    est_publie: formData.get("est_publie") === "on",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Champs invalides.",
    };
  }

  const supabase = await createClient();
  const { error } = id
    ? await supabase.from("competences").update(parsed.data).eq("id", id)
    : await supabase.from("competences").insert(parsed.data);

  if (error) {
    return { status: "error", message: "Erreur lors de l'enregistrement." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/competences");
  return { status: "success", message: id ? "Compétence modifiée." : "Compétence ajoutée." };
}

export async function deleteCompetenceAction(id: string) {
  await requireAdmin();
  const supabase = await createClient();
  await supabase.from("competences").delete().eq("id", id);
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/competences");
}

// --- MESSAGES ---
const contactSchema = z.object({
  nom: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  objet: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(5000),
});

export async function sendContactMessage(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  if (String(formData.get("website") ?? "").trim().length > 0) {
    return { status: "success", message: "Message envoyé avec succès." };
  }

  const parsed = contactSchema.safeParse({
    nom: String(formData.get("nom") ?? ""),
    email: String(formData.get("email") ?? ""),
    objet: String(formData.get("objet") ?? ""),
    message: String(formData.get("message") ?? ""),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Veuillez remplir tous les champs correctement (message ≥ 10 caractères).",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Messagerie en attente de configuration Supabase.",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("messages")
    .insert({ ...parsed.data, est_lu: false });

  if (error) {
    return { status: "error", message: "Erreur lors de l'envoi du message." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/messages");
  return {
    status: "success",
    message: "Merci ! Votre message a bien été transmis à Abdou Lahad Niang.",
  };
}

export async function toggleMessageReadAction(id: string, estLu: boolean) {
  await requireAdmin();
  const supabase = await createClient();
  await supabase.from("messages").update({ est_lu: estLu }).eq("id", id);
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
}

export async function deleteMessageAction(id: string) {
  await requireAdmin();
  const supabase = await createClient();
  await supabase.from("messages").delete().eq("id", id);
  revalidatePath("/admin");
  revalidatePath("/admin/messages");
}
