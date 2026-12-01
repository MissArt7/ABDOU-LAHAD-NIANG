"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import { Save, Upload, FileText, ExternalLink, Trash2 } from "lucide-react";
import {
  updateProfilAction,
  saveProfilMediaUrlAction,
  type ActionState,
} from "@/actions/admin";
import { uploadAdminFileFromBrowser } from "@/lib/supabase/client-upload";
import type { DbProfil } from "@/lib/queries/portfolio";
import { StatusBanner } from "@/components/admin/admin-ui";

const INITIAL: ActionState = { status: "idle" };

function MediaCard({
  title,
  field,
  kind,
  currentUrl,
}: {
  title: string;
  field: "photo_url" | "cv_url";
  kind: "image" | "pdf";
  currentUrl: string | null;
}) {
  const [state, setState] = useState<ActionState>(INITIAL);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem("file") as HTMLInputElement | null;
    const file = input?.files?.[0];
    if (!file) return;

    setPending(true);
    setState(INITIAL);
    try {
      const up = await uploadAdminFileFromBrowser(file, kind);
      if (up.error || !up.url) {
        setState({ status: "error", message: up.error ?? "Erreur upload." });
        return;
      }
      const res = await saveProfilMediaUrlAction(field, up.url);
      setState(res);
      if (res.status === "success") form.reset();
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#0F172A]/10 bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-heading text-base font-semibold text-[#0F172A]">
          {title}
        </h3>
        {currentUrl && (
          <button
            type="button"
            onClick={async () => {
              const res = await saveProfilMediaUrlAction(field, null);
              setState(res);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#0F172A]/15 px-3 py-1 text-xs text-[#92400E] hover:bg-[#FEF3C7]"
          >
            <Trash2 className="size-3" /> Retirer
          </button>
        )}
      </div>

      {currentUrl && (
        <div className="mb-4">
          {kind === "pdf" ? (
            <a
              href={currentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E4ECF5] px-4 py-2 text-xs font-semibold text-[#1D4E89]"
            >
              <FileText className="size-4" /> Voir le CV actuel
              <ExternalLink className="size-3.5" />
            </a>
          ) : (
            <div className="relative h-36 w-28 overflow-hidden rounded-xl border border-[#0F172A]/10">
              <Image
                src={currentUrl}
                alt={title}
                fill
                className="object-cover"
                sizes="112px"
              />
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="file"
          name="file"
          required
          accept={
            kind === "pdf" ? "application/pdf" : "image/jpeg,image/png,image/webp"
          }
          className="block w-full text-xs text-[#0F172A]/70 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#E4ECF5] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#1D4E89]"
        />
        <StatusBanner state={state} />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#1D4E89] px-5 text-xs font-semibold text-white hover:bg-[#0B1220] disabled:opacity-60"
        >
          <Upload className="size-3.5" />
          {pending ? "Téléversement..." : "Téléverser"}
        </button>
      </form>
    </div>
  );
}

export function ProfilManager({ profil }: { profil: DbProfil }) {
  const [state, formAction, isPending] = useActionState(
    updateProfilAction,
    INITIAL
  );

  return (
    <div className="space-y-8">
      <form
        action={formAction}
        className="space-y-5 rounded-3xl border border-[#0F172A]/10 bg-white p-6 sm:p-8"
      >
        <h2 className="font-heading text-xl font-semibold text-[#0F172A]">
          Identité &amp; Coordonnées
        </h2>
        <StatusBanner state={state} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nom" className="mb-1 block text-xs font-semibold">
              Nom complet
            </label>
            <input
              id="nom"
              name="nom"
              required
              defaultValue={profil.nom}
              className="h-11 w-full rounded-xl border border-[#0F172A]/15 px-4 text-sm"
            />
          </div>
          <div>
            <label htmlFor="titre" className="mb-1 block text-xs font-semibold">
              Titre professionnel
            </label>
            <input
              id="titre"
              name="titre"
              required
              defaultValue={profil.titre}
              className="h-11 w-full rounded-xl border border-[#0F172A]/15 px-4 text-sm"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="specialite"
            className="mb-1 block text-xs font-semibold"
          >
            Spécialité / Accroche
          </label>
          <input
            id="specialite"
            name="specialite"
            required
            defaultValue={profil.specialite}
            className="h-11 w-full rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <div>
          <label htmlFor="bio" className="mb-1 block text-xs font-semibold">
            Présentation / Bio
          </label>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            required
            defaultValue={profil.bio}
            className="w-full rounded-xl border border-[#0F172A]/15 px-4 py-3 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="telephone"
              className="mb-1 block text-xs font-semibold"
            >
              Téléphone / WhatsApp
            </label>
            <input
              id="telephone"
              name="telephone"
              required
              defaultValue={profil.telephone}
              className="h-11 w-full rounded-xl border border-[#0F172A]/15 px-4 text-sm"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-xs font-semibold">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              defaultValue={profil.email}
              className="h-11 w-full rounded-xl border border-[#0F172A]/15 px-4 text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="localisation"
              className="mb-1 block text-xs font-semibold"
            >
              Localisation
            </label>
            <input
              id="localisation"
              name="localisation"
              required
              defaultValue={profil.localisation}
              className="h-11 w-full rounded-xl border border-[#0F172A]/15 px-4 text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1D4E89] px-6 text-sm font-semibold text-white hover:bg-[#0B1220] disabled:opacity-60"
          >
            <Save className="size-4" />
            {isPending ? "Enregistrement..." : "Enregistrer le profil"}
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <MediaCard
          title="Photo professionnelle (JPG, PNG, WebP — max 5 Mo)"
          field="photo_url"
          kind="image"
          currentUrl={profil.photo_url}
        />
        <MediaCard
          title="CV téléchargeable (PDF uniquement — max 10 Mo)"
          field="cv_url"
          kind="pdf"
          currentUrl={profil.cv_url}
        />
      </div>
    </div>
  );
}
