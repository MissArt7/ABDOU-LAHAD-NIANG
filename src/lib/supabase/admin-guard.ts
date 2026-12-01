import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function requireAdmin() {
  if (!isSupabaseConfigured()) {
    redirect("/admin/login");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminUserId = process.env.ADMIN_USER_ID;

  const isAuthorized =
    (adminEmail && user.email === adminEmail) ||
    (adminUserId && user.id === adminUserId);

  if (!isAuthorized) {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return user;
}
