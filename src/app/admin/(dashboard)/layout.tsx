import { Suspense } from "react";
import { requireAdmin } from "@/lib/supabase/admin-guard";
import { AdminSidebar } from "@/components/admin/admin-ui";

async function ProtectedAdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();
  return (
    <div className="flex min-h-screen flex-col bg-[#ECEFF3] lg:flex-row">
      <AdminSidebar adminEmail={user.email} />
      <main className="flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#ECEFF3]">
          <div className="size-10 animate-spin rounded-full border-2 border-[#1D4E89] border-t-transparent" />
        </div>
      }
    >
      <ProtectedAdminShell>{children}</ProtectedAdminShell>
    </Suspense>
  );
}
