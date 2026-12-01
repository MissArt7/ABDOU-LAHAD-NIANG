"use client";

import { useActionState, useState, useTransition } from "react";
import { Plus, Pencil, Mail, MailOpen } from "lucide-react";
import {
  saveMissionAction,
  deleteMissionAction,
  saveExperienceAction,
  deleteExperienceAction,
  saveFormationAction,
  deleteFormationAction,
  saveCompetenceAction,
  deleteCompetenceAction,
  toggleMessageReadAction,
  deleteMessageAction,
  type ActionState,
} from "@/actions/admin";
import type {
  DbCompetence,
  DbExperience,
  DbFormation,
  DbMessage,
  DbMission,
} from "@/lib/queries/portfolio";
import {
  ConfirmDeleteButton,
  StatusBanner,
} from "@/components/admin/admin-ui";

const INITIAL: ActionState = { status: "idle" };

// --- 1. MISSIONS ---
export function MissionsManager({ missions }: { missions: DbMission[] }) {
  const [editing, setEditing] = useState<DbMission | null>(null);
  const [key, setKey] = useState(0);
  const [state, formAction, pending] = useActionState(saveMissionAction, INITIAL);

  return (
    <div className="space-y-6">
      <form
        key={key}
        action={formAction}
        className="space-y-4 rounded-3xl border border-[#0F172A]/10 bg-white p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">
            {editing ? "Modifier la mission" : "Ajouter une mission industrielle"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setKey((k) => k + 1);
              }}
              className="cursor-pointer text-xs font-semibold text-[#1D4E89] hover:underline"
            >
              + Nouvelle mission
            </button>
          )}
        </div>
        <StatusBanner state={state} />
        {editing && <input type="hidden" name="id" value={editing.id} />}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            name="code"
            required
            defaultValue={editing?.code ?? `0${missions.length + 1}`}
            placeholder="Code (01)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="categorie"
            required
            defaultValue={editing?.categorie ?? ""}
            placeholder="Catégorie (CAO-DAO · 3D)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="periode"
            required
            defaultValue={editing?.periode ?? ""}
            placeholder="Période (2025 — Présent)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            name="titre"
            required
            defaultValue={editing?.titre ?? ""}
            placeholder="Titre de la mission"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="organisation"
            required
            defaultValue={editing?.organisation ?? ""}
            placeholder="Organisation / Site (EMI · SOCOCIM)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            name="role"
            required
            defaultValue={editing?.role ?? ""}
            placeholder="Rôle occupé"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="outils"
            defaultValue={editing?.outils.join(", ") ?? ""}
            placeholder="Outils (séparés par virgule : SolidWorks, AutoCAD)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <textarea
          name="resume"
          rows={2}
          required
          defaultValue={editing?.resume ?? ""}
          placeholder="Résumé court"
          className="w-full rounded-xl border border-[#0F172A]/15 px-4 py-3 text-sm"
        />

        <textarea
          name="livrables"
          rows={3}
          defaultValue={editing?.livrables.join("\n") ?? ""}
          placeholder="Livrables / réalisations (un par ligne)"
          className="w-full rounded-xl border border-[#0F172A]/15 px-4 py-3 text-sm"
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <input
              name="ordre"
              type="number"
              min={0}
              defaultValue={editing?.ordre ?? missions.length}
              className="h-10 w-24 rounded-xl border border-[#0F172A]/15 px-3 text-sm"
            />
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="est_publie"
                defaultChecked={editing ? editing.est_publie : true}
                className="size-4 accent-[#1D4E89]"
              />
              Publiée
            </label>
          </div>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1D4E89] px-6 text-sm font-semibold text-white hover:bg-[#0B1220] disabled:opacity-60"
          >
            <Plus className="size-4" />
            {pending ? "..." : editing ? "Mettre à jour" : "Ajouter"}
          </button>
        </div>
      </form>

      <div className="space-y-3 rounded-3xl border border-[#0F172A]/10 bg-white p-6">
        <h3 className="font-heading text-base font-semibold">
          Missions enregistrées ({missions.length})
        </h3>
        {missions.length === 0 ? (
          <p className="text-sm text-[#0F172A]/60 italic">
            Aucune mission en base (le site public affiche les 4 missions du CV par défaut).
          </p>
        ) : (
          missions.map((m) => (
            <div
              key={m.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F3F5F8] p-4"
            >
              <div>
                <p className="font-semibold text-[#0F172A]">
                  {m.code} — {m.titre}
                </p>
                <p className="text-xs text-[#0F172A]/65">
                  {m.organisation} · {m.periode}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(m);
                    setKey((k) => k + 1);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#1D4E89]"
                >
                  <Pencil className="size-3.5" /> Modifier
                </button>
                <ConfirmDeleteButton onConfirm={() => deleteMissionAction(m.id)} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// --- 2. EXPÉRIENCES ---
export function ExperiencesManager({
  experiences,
}: {
  experiences: DbExperience[];
}) {
  const [editing, setEditing] = useState<DbExperience | null>(null);
  const [key, setKey] = useState(0);
  const [state, formAction, pending] = useActionState(
    saveExperienceAction,
    INITIAL
  );

  return (
    <div className="space-y-6">
      <form
        key={key}
        action={formAction}
        className="space-y-4 rounded-3xl border border-[#0F172A]/10 bg-white p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">
            {editing ? "Modifier l'expérience" : "Ajouter une expérience"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setKey((k) => k + 1);
              }}
              className="cursor-pointer text-xs font-semibold text-[#1D4E89] hover:underline"
            >
              + Nouvelle
            </button>
          )}
        </div>
        <StatusBanner state={state} />
        {editing && <input type="hidden" name="id" value={editing.id} />}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            name="periode"
            required
            defaultValue={editing?.periode ?? ""}
            placeholder="Période (2025 — Présent)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="sigle"
            required
            defaultValue={editing?.sigle ?? ""}
            placeholder="Sigle (EMI, CCL, LCS)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="ordre"
            type="number"
            min={0}
            defaultValue={editing?.ordre ?? experiences.length}
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            name="poste"
            required
            defaultValue={editing?.poste ?? ""}
            placeholder="Intitulé du poste"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="organisation"
            required
            defaultValue={editing?.organisation ?? ""}
            placeholder="Organisation"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <textarea
          name="missions"
          rows={4}
          defaultValue={editing?.missions.join("\n") ?? ""}
          placeholder="Missions réalisées (une par ligne)"
          className="w-full rounded-xl border border-[#0F172A]/15 px-4 py-3 text-sm"
        />

        <div className="flex items-center justify-between">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="est_publie"
              defaultChecked={editing ? editing.est_publie : true}
              className="size-4 accent-[#1D4E89]"
            />
            Publiée
          </label>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1D4E89] px-6 text-sm font-semibold text-white hover:bg-[#0B1220] disabled:opacity-60"
          >
            <Plus className="size-4" />
            {pending ? "..." : editing ? "Mettre à jour" : "Ajouter"}
          </button>
        </div>
      </form>

      <div className="space-y-3 rounded-3xl border border-[#0F172A]/10 bg-white p-6">
        <h3 className="font-heading text-base font-semibold">
          Expériences enregistrées ({experiences.length})
        </h3>
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F3F5F8] p-4"
          >
            <div>
              <p className="font-semibold text-[#0F172A]">{exp.poste}</p>
              <p className="text-xs text-[#0F172A]/65">
                {exp.organisation} · {exp.periode}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditing(exp);
                  setKey((k) => k + 1);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#1D4E89]"
              >
                <Pencil className="size-3.5" /> Modifier
              </button>
              <ConfirmDeleteButton
                onConfirm={() => deleteExperienceAction(exp.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 3. FORMATIONS ---
export function FormationsManager({
  formations,
}: {
  formations: DbFormation[];
}) {
  const [editing, setEditing] = useState<DbFormation | null>(null);
  const [key, setKey] = useState(0);
  const [state, formAction, pending] = useActionState(
    saveFormationAction,
    INITIAL
  );

  return (
    <div className="space-y-6">
      <form
        key={key}
        action={formAction}
        className="space-y-4 rounded-3xl border border-[#0F172A]/10 bg-white p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">
            {editing ? "Modifier la formation" : "Ajouter une formation"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setKey((k) => k + 1);
              }}
              className="cursor-pointer text-xs font-semibold text-[#1D4E89] hover:underline"
            >
              + Nouvelle
            </button>
          )}
        </div>
        <StatusBanner state={state} />
        {editing && <input type="hidden" name="id" value={editing.id} />}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <input
            name="diplome"
            required
            defaultValue={editing?.diplome ?? ""}
            placeholder="Diplôme / Certification"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="etablissement"
            required
            defaultValue={editing?.etablissement ?? ""}
            placeholder="Établissement"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            name="periode"
            required
            defaultValue={editing?.periode ?? ""}
            placeholder="Année (2025 — 2026)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="details"
            defaultValue={editing?.details ?? ""}
            placeholder="Précisions (optionnel)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="ordre"
            type="number"
            min={0}
            defaultValue={editing?.ordre ?? formations.length}
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="est_publie"
              defaultChecked={editing ? editing.est_publie : true}
              className="size-4 accent-[#1D4E89]"
            />
            Publiée
          </label>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1D4E89] px-6 text-sm font-semibold text-white hover:bg-[#0B1220] disabled:opacity-60"
          >
            <Plus className="size-4" />
            {pending ? "..." : editing ? "Mettre à jour" : "Ajouter"}
          </button>
        </div>
      </form>

      <div className="space-y-3 rounded-3xl border border-[#0F172A]/10 bg-white p-6">
        <h3 className="font-heading text-base font-semibold">
          Formations enregistrées ({formations.length})
        </h3>
        {formations.map((f) => (
          <div
            key={f.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F3F5F8] p-4"
          >
            <div>
              <p className="font-semibold text-[#0F172A]">{f.diplome}</p>
              <p className="text-xs text-[#0F172A]/65">
                {f.etablissement} · {f.periode}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditing(f);
                  setKey((k) => k + 1);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#1D4E89]"
              >
                <Pencil className="size-3.5" /> Modifier
              </button>
              <ConfirmDeleteButton
                onConfirm={() => deleteFormationAction(f.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 4. COMPÉTENCES ---
export function CompetencesManager({
  competences,
}: {
  competences: DbCompetence[];
}) {
  const [editing, setEditing] = useState<DbCompetence | null>(null);
  const [key, setKey] = useState(0);
  const [state, formAction, pending] = useActionState(
    saveCompetenceAction,
    INITIAL
  );

  return (
    <div className="space-y-6">
      <form
        key={key}
        action={formAction}
        className="space-y-4 rounded-3xl border border-[#0F172A]/10 bg-white p-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold">
            {editing ? "Modifier la compétence" : "Ajouter une compétence"}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setKey((k) => k + 1);
              }}
              className="cursor-pointer text-xs font-semibold text-[#1D4E89] hover:underline"
            >
              + Nouvelle
            </button>
          )}
        </div>
        <StatusBanner state={state} />
        {editing && <input type="hidden" name="id" value={editing.id} />}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <input
            name="nom"
            required
            defaultValue={editing?.nom ?? ""}
            placeholder="Compétence (SolidWorks...)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="categorie"
            required
            defaultValue={editing?.categorie ?? ""}
            placeholder="Catégorie (CAO / Modélisation 3D)"
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
          <input
            name="ordre"
            type="number"
            min={0}
            defaultValue={editing?.ordre ?? competences.length}
            className="h-11 rounded-xl border border-[#0F172A]/15 px-4 text-sm"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="est_publie"
              defaultChecked={editing ? editing.est_publie : true}
              className="size-4 accent-[#1D4E89]"
            />
            Publiée
          </label>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#1D4E89] px-6 text-sm font-semibold text-white hover:bg-[#0B1220] disabled:opacity-60"
          >
            <Plus className="size-4" />
            {pending ? "..." : editing ? "Mettre à jour" : "Ajouter"}
          </button>
        </div>
      </form>

      <div className="space-y-3 rounded-3xl border border-[#0F172A]/10 bg-white p-6">
        <h3 className="font-heading text-base font-semibold">
          Compétences enregistrées ({competences.length})
        </h3>
        {competences.map((c) => (
          <div
            key={c.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F3F5F8] p-4"
          >
            <div>
              <p className="font-semibold text-[#0F172A]">{c.nom}</p>
              <p className="text-xs text-[#0F172A]/65">{c.categorie}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditing(c);
                  setKey((k) => k + 1);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#1D4E89]"
              >
                <Pencil className="size-3.5" /> Modifier
              </button>
              <ConfirmDeleteButton
                onConfirm={() => deleteCompetenceAction(c.id)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 5. MESSAGES ---
export function MessagesManager({ messages }: { messages: DbMessage[] }) {
  const [pending, start] = useTransition();

  return (
    <div className="space-y-4 rounded-3xl border border-[#0F172A]/10 bg-white p-6">
      <h2 className="font-heading text-lg font-semibold">
        Messages reçus ({messages.length})
      </h2>
      {messages.length === 0 ? (
        <p className="text-sm text-[#0F172A]/60 italic">
          Aucun message reçu pour le moment.
        </p>
      ) : (
        messages.map((m) => (
          <div
            key={m.id}
            className={`rounded-2xl border p-5 ${
              m.est_lu
                ? "border-[#0F172A]/10 bg-[#F3F5F8]"
                : "border-[#1D4E89] bg-[#E4ECF5]/60"
            }`}
          >
            <div className="mb-2 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-heading text-base font-semibold text-[#0F172A]">
                  {m.objet}
                </p>
                <p className="text-xs text-[#0F172A]/65">
                  {m.nom} ({m.email})
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.objet)}`}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#1D4E89]"
                >
                  <Mail className="size-3.5" /> Répondre
                </a>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() =>
                    start(() => toggleMessageReadAction(m.id, !m.est_lu))
                  }
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A]"
                >
                  <MailOpen className="size-3.5" />
                  {m.est_lu ? "Marquer non lu" : "Marquer lu"}
                </button>
                <ConfirmDeleteButton
                  onConfirm={() => deleteMessageAction(m.id)}
                />
              </div>
            </div>
            <p className="whitespace-pre-line text-sm text-[#0F172A]/85">
              {m.message}
            </p>
          </div>
        ))
      )}
    </div>
  );
}
