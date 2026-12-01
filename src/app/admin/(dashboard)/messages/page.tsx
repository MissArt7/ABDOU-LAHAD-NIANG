import { Suspense } from "react";
import { getAdminData } from "@/lib/queries/portfolio";
import { MessagesManager } from "@/components/admin/sections-managers";

async function Content() {
  const { messages } = await getAdminData();
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="font-heading text-3xl font-semibold text-[#0F172A]">
        Boîte de réception
      </h1>
      <MessagesManager messages={messages} />
    </div>
  );
}

export default function AdminMessagesPage() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-white" />}>
      <Content />
    </Suspense>
  );
}
