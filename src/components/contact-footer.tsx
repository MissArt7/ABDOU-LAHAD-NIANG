"use client";

import { useState } from "react";
import { Check, Copy, Mail, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { CV_DATA } from "@/data/cv";

const MARQUEE_ROW_1 = [
  "SOLIDWORKS",
  "AUTOCAD",
  "TEKLA STRUCTURES",
  "ROBOT STRUCTURAL ANALYSIS",
  "MODÉLISATION 3D",
  "CONCEPTION MÉCANIQUE",
];

const MARQUEE_ROW_2 = [
  "MAINTENANCE INDUSTRIELLE",
  "AUTOMATISME",
  "CÂBLAGE HYDRAULIQUE & PNEUMATIQUE",
  "SUIVI DE PROJETS",
  "ALIGNEMENT MOTEURS",
  "CONTRÔLE DES BLINDAGES",
];

const CHAT_BUBBLES = [
  {
    text: "Besoin d'un plan 3D SolidWorks ou AutoCAD ?",
    align: "self-start",
    style: "bg-white text-[#132529]",
  },
  {
    text: "Transporteur à bande, trémie ou structure Tekla.",
    align: "self-end",
    style: "bg-[#C7ECD9] text-[#132529]",
  },
  {
    text: "Un suivi de chantier ou contrôle d'usure sur site ?",
    align: "self-start",
    style: "bg-white text-[#132529]",
  },
  {
    text: "Disponible à HLM Rufisque & partout au Sénégal.",
    align: "self-end",
    style: "bg-[#C9FA8E] text-[#132529]",
  },
];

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
    <>
      {/* Section 6 : Bannière conversationnelle vert forêt (signature renoenergie.ca) */}
      <section
        id="contact"
        className="bg-white px-3 pt-4 pb-8 sm:px-5"
        aria-labelledby="contact-titre"
      >
        <div className="mx-auto max-w-[1400px] rounded-3xl bg-[#115740] px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2
                id="contact-titre"
                className="font-heading text-3xl leading-[1.1] font-semibold tracking-tight sm:text-5xl"
              >
                Parlons de votre prochain{" "}
                <span className="text-[#C9FA8E]">projet industriel.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                Conception CAO-DAO, maintenance industrielle ou suivi de travaux
                — contactez-moi directement.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CV_DATA.identite.email}`}
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#115740]"
                >
                  <Mail className="size-4" />
                  Envoyer un e-mail
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-5 text-sm font-medium text-white transition-colors hover:bg-white/20"
                >
                  {copied ? (
                    <>
                      <Check className="size-4 text-[#C9FA8E]" />
                      Copié !
                    </>
                  ) : (
                    <>
                      <Copy className="size-4" />
                      {CV_DATA.identite.email}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 4 bulles conversationnelles décalées (signature renoenergie.ca) */}
            <div className="flex flex-col gap-3.5 lg:col-span-6">
              {CHAT_BUBBLES.map((b) => (
                <div
                  key={b.text}
                  className={`max-w-[85%] rounded-full px-5 py-3 text-sm font-medium shadow-sm ${b.align} ${b.style}`}
                >
                  {b.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9 : Double bandeau défilant sur fond blanc */}
      <div
        aria-hidden="true"
        className="overflow-hidden bg-white py-8 select-none"
      >
        <div className="mb-3 flex w-max gap-8 animate-marquee-left">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
            <span
              key={`r1-${i}`}
              className="flex items-center gap-4 font-heading text-lg font-semibold tracking-tight text-[#132529]"
            >
              <span className="size-2.5 rounded-full bg-[#115740]" />
              {item}
            </span>
          ))}
        </div>
        <div className="flex w-max gap-8 animate-marquee-right">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
            <span
              key={`r2-${i}`}
              className="flex items-center gap-4 font-heading text-lg font-semibold tracking-tight text-[#115740]/85"
            >
              <span className="size-2.5 rounded-full bg-[#C9FA8E]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Footer encadré vert pin profond avec CTA lime centré */}
      <footer className="bg-white px-3 pt-4 pb-0 sm:px-5">
        <div className="mx-auto max-w-[1400px] rounded-t-3xl bg-[#0D2B24] px-6 pt-16 pb-10 text-white sm:px-10 lg:px-14">
          {/* Bandeau supérieur centré */}
          <div className="mx-auto mb-14 max-w-xl text-center">
            <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
              Prêt à fiabiliser vos installations industrielles ?
            </h2>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={CV_DATA.identite.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#C9FA8E] px-7 text-sm font-semibold text-[#132529] transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="size-4" />
                Discuter sur WhatsApp
                <ArrowUpRight className="size-4" />
              </a>
              <a
                href={CV_DATA.identite.telephoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#C7ECD9] px-6 text-sm font-semibold text-[#132529] transition-transform hover:scale-[1.03]"
              >
                <Phone className="size-4" />
                {CV_DATA.identite.telephone}
              </a>
            </div>
          </div>

          {/* Grille liens */}
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 border-t border-white/10 pt-10 text-sm sm:grid-cols-3">
            <div>
              <p className="font-heading text-base font-bold text-white">
                {CV_DATA.identite.nom}
              </p>
              <p className="mt-1 text-xs text-[#C7ECD9]">
                {CV_DATA.identite.titre} · {CV_DATA.identite.localisation}
              </p>
            </div>
            <div className="flex flex-wrap gap-5 text-xs text-white/75 sm:justify-center">
              <a href="#expertises" className="hover:text-[#C9FA8E]">
                Expertises
              </a>
              <a href="#experiences" className="hover:text-[#C9FA8E]">
                Expériences
              </a>
              <a href="#missions" className="hover:text-[#C9FA8E]">
                Missions
              </a>
              <a href="#profil" className="hover:text-[#C9FA8E]">
                Profil
              </a>
            </div>
            <div className="text-xs text-white/60 sm:text-right">
              © 2026 {CV_DATA.identite.nom}
            </div>
          </div>

          {/* Grand wordmark bicolore en bas */}
          <div className="mt-12 text-center">
            <p className="font-heading text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-white">ABDOU LAHAD </span>
              <span className="text-[#C7ECD9]">NIANG</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
