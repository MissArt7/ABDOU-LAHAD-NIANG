"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Lock, ArrowLeft, AlertCircle, LogIn } from "lucide-react";
import { loginAdmin, type LoginState } from "@/actions/auth";

const INITIAL: LoginState = {};

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(loginAdmin, INITIAL);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#ECEFF3] px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-[#0F172A]/10 bg-white p-8 shadow-[0_14px_40px_rgba(15,23,42,0.08)] sm:p-10">
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-2xl bg-[#1D4E89] text-[#F59E0B]">
          <Lock className="size-6" />
        </div>

        <div className="mb-8 text-center">
          <p className="mb-1 text-xs font-semibold tracking-[0.14em] text-[#1D4E89] uppercase">
            Espace sécurisé
          </p>
          <h1 className="font-heading text-2xl font-semibold text-[#0F172A]">
            Administration
          </h1>
          <p className="mt-1 text-sm text-[#0F172A]/65">
            Portfolio d&apos;Abdou Lahad Niang — Électromécanicien
          </p>
        </div>

        {state.error && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#B45309]/40 bg-[#FEF3C7] p-4 text-sm text-[#92400E]"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{state.error}</span>
          </div>
        )}

        <form action={formAction} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-[#0F172A]"
            >
              Adresse e-mail administrateur
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="niangabdoulahad499@gmail.com"
              className="h-11 w-full rounded-xl border border-[#0F172A]/15 px-4 text-sm focus:border-[#1D4E89] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/25"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-[#0F172A]"
            >
              Mot de passe
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              placeholder="••••••••"
              className="h-11 w-full rounded-xl border border-[#0F172A]/15 px-4 text-sm focus:border-[#1D4E89] focus:outline-none focus:ring-2 focus:ring-[#1D4E89]/25"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1D4E89] text-sm font-semibold text-white transition-colors hover:bg-[#0B1220] disabled:opacity-60"
          >
            <LogIn className="size-4" />
            {isPending ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <div className="mt-8 border-t border-[#0F172A]/10 pt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F172A]/65 hover:text-[#1D4E89]"
          >
            <ArrowLeft className="size-3.5" />
            Retour au portfolio public
          </Link>
        </div>
      </div>
    </main>
  );
}
