"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/admin-guard";

const loginSchema = z.object({
  email: z.string().trim().email("Adresse e-mail invalide."),
  password: z.string().min(6, "Mot de passe invalide."),
});

export interface LoginState {
  error?: string;
}

export async function loginAdmin(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "Supabase n'est pas encore configuré. Ajoutez vos variables d'environnement.",
    };
  }

  const parsed = loginSchema.safeParse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  if (!parsed.success) {
    return { error: "Veuillez saisir un e-mail et un mot de passe valides." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error || !data.user) {
    return { error: "Identifiants incorrects." };
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminUserId = process.env.ADMIN_USER_ID;
  const isAuthorized =
    (adminEmail && data.user.email === adminEmail) ||
    (adminUserId && data.user.id === adminUserId);

  if (!isAuthorized) {
    await supabase.auth.signOut();
    return { error: "Ce compte n'est pas autorisé à administrer ce portfolio." };
  }

  redirect("/admin");
}

export async function logoutAdmin() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
