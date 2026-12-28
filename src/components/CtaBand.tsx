"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { COMPANY } from "@/data/site";
import { useLocale } from "./LocaleContext";
import { AccentLine } from "./Motion";

export function CtaBand({
  title,
  description,
  productContext,
}: {
  title?: string;
  description?: string;
  productContext?: string;
}) {
  const { t } = useLocale();
  const href = productContext
    ? `/contact?product=${encodeURIComponent(productContext)}`
    : "/contact";

  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
      <div className="hairline-grid-dark absolute inset-0 opacity-70" />
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-navy-700/40 to-transparent" />
      <div className="container-corp relative grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <div className="flex items-center gap-3">
            <AccentLine className="w-8" color="bg-bronze-400" />
            <span className="eyebrow text-bronze-400">
              {t("Engineering Proposal", "Projektanfrage")}
            </span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem]">
            {title ||
              t(
                "Have a welding, cutting or handling job?",
                "Haben Sie eine Schweiß-, Schneid- oder Handhabungsaufgabe?"
              )}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-graphite-200 sm:text-lg">
            {description ||
              t(
                "Send us your part drawings, materials and volumes. Our engineers design every system around your workpieces.",
                "Senden Sie uns Ihre Bauteilzeichnungen, Werkstoffe und Stückzahlen. Unsere Ingenieure konstruieren jede Anlage rund um Ihre Werkstücke."
              )}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
          <Link
            href={href}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-bronze-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-bronze-600 lg:w-64"
          >
            <span>{t("Request a Quote", "Angebot anfordern")}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href={`mailto:${COMPANY.email}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border border-white/25 px-6 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 lg:w-64"
          >
            <Mail className="h-4 w-4 text-bronze-400" />
            <span>{COMPANY.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
