"use client";

import { createClient } from "@/lib/supabase/client";

const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const PDF_TYPES = new Set(["application/pdf"]);
const MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
};

export async function uploadAdminFileFromBrowser(
  file: File,
  kind: "image" | "pdf"
): Promise<{ url?: string; error?: string }> {
  if (!file || file.size === 0) {
    return { error: "Veuillez sélectionner un fichier valide." };
  }

  const allowed = kind === "image" ? IMAGE_TYPES : PDF_TYPES;
  const maxBytes = kind === "image" ? 5 * 1024 * 1024 : 10 * 1024 * 1024;

  if (!allowed.has(file.type)) {
    return {
      error:
        kind === "image"
          ? "Formats acceptés : JPG, PNG ou WebP (max 5 Mo)."
          : "Seul le format PDF est accepté pour le CV (max 10 Mo).",
    };
  }

  if (file.size > maxBytes) {
    return {
      error:
        kind === "image"
          ? "L'image dépasse 5 Mo."
          : "Le fichier PDF dépasse 10 Mo.",
    };
  }

  const bucket = kind === "image" ? "abdou-media" : "abdou-documents";
  const folder = kind === "image" ? "profil" : "cv";
  const ext = MIME_TO_EXT[file.type];
  const filePath = `${folder}/${folder}-${Date.now()}.${ext}`;

  const supabase = createClient();
  const { error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, { contentType: file.type, upsert: false });

  if (error) {
    return { error: `Échec du téléversement : ${error.message}` };
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(bucket).getPublicUrl(filePath);

  return { url: publicUrl };
}
