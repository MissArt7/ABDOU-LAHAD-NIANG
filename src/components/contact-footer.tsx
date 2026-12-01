"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CV_DATA } from "@/data/cv";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CV_DATA.identite.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#E2E6EC] bg-[#FAFAFA] px-5 pt-20 pb-8 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Bloc contact industriel épuré */}
        <div className="chamfer mb-16 border border-[#E2E6EC] bg-[#14181F] p-8 text-white sm:p-12">
          <p className="mb-3 font-mono text-xs tracking-[0.14em] text-[#D97706] uppercase">
            04 — Contact &amp; Disponibilité
          </p>
          <h2 className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-4xl">
            Un projet en conception mécanique, maintenance industrielle ou suivi
            de chantier ?
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Basé à {CV_DATA.identite.localisation}, je reste disponible pour
            échanger sur vos besoins industriels et opportunités de
            collaboration.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CV_DATA.identite.email}`}
              className="chamfer-sm inline-flex h-11 items-center gap-2 bg-[#D97706] px-5 font-mono text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B45309]"
            >
              <Mail className="size-4" />
              Envoyer un e-mail
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="chamfer-sm inline-flex h-11 cursor-pointer items-center gap-2 border border-white/20 bg-white/5 px-5 font-mono text-xs font-medium tracking-[0.06em] text-white transition-colors hover:bg-white/10"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-[#D97706]" />
                  E-mail copié
                </>
              ) : (
                <>
                  <Copy className="size-3.5" />
                  {CV_DATA.identite.email}
                </>
              )}
            </button>

            <a
              href={CV_DATA.identite.telephoneHref}
              className="chamfer-sm inline-flex h-11 items-center gap-2 border border-white/20 bg-white/5 px-5 font-mono text-xs font-medium text-white transition-colors hover:bg-white/10"
            >
              <Phone className="size-3.5 text-[#D97706]" />
              {CV_DATA.identite.telephone}
            </a>

            <a
              href={CV_DATA.identite.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer-sm inline-flex h-11 items-center gap-2 border border-white/20 bg-white/5 px-5 font-mono text-xs font-medium text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="size-3.5 text-[#D97706]" />
              WhatsApp
            </a>
          </div>
        </div>

        {/* Barre utilitaire suisse ultra-épurée (inspirée de sreenurj.com) */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E2E6EC] pt-6 font-mono text-xs text-[#5B6574] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <MapPin className="size-3.5 text-[#D97706]" />
            <span>
              {CV_DATA.identite.nom} · {CV_DATA.identite.localisation}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6 uppercase">
            <a href="#accueil" className="hover:text-[#14181F]">
              Haut
            </a>
            <a href="#realisations" className="hover:text-[#14181F]">
              Réalisations
            </a>
            <a href="#parcours" className="hover:text-[#14181F]">
              Parcours
            </a>
            <span>© 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
