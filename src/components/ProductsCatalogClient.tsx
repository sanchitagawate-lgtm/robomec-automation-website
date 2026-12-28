"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCT_RANGES } from "@/data/site";
import { useLocale } from "./LocaleContext";
import { Reveal } from "./Motion";

const CATS = ["All", "Welding", "Cutting", "Handling", "Wind Energy"] as const;

export function ProductsCatalogClient() {
  const { locale, t } = useLocale();
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");

  const items = cat === "All" ? PRODUCT_RANGES : PRODUCT_RANGES.filter((p) => p.category === cat);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-corp">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-graphite-200 pb-6">
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-sm border px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  cat === c
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-graphite-200 bg-graphite-50 text-graphite-700 hover:border-navy-700"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="font-mono text-xs text-graphite-500">
            Showing {items.length} of {PRODUCT_RANGES.length} product ranges
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((range, i) => (
            <Reveal key={range.slug} delay={i * 0.04}>
              <Link
                href={`/products/${range.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-graphite-200 bg-white transition-all hover:-translate-y-1 hover:border-navy-700 hover:shadow-elevated"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-graphite-100">
                  <img
                    src={range.heroImage}
                    alt={range.heroAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 rounded-sm bg-navy-950/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white">
                    {range.code} · {locale === "de" ? range.categoryDe : range.category}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="font-display text-xl font-bold text-navy-900 group-hover:text-navy-700">
                    {locale === "de" ? range.titleDe : range.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-graphite-500">
                    {locale === "de" ? range.taglineDe : range.tagline}
                  </p>
                  <ul className="mt-4 flex-1 space-y-1.5 border-t border-graphite-100 pt-4 text-xs text-graphite-600">
                    {(locale === "de" ? range.coverageDe : range.coverage).slice(0, 3).map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze-500" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex items-center justify-between border-t border-graphite-100 pt-4 text-xs font-semibold uppercase tracking-wider text-navy-700">
                    <span>{t("View range", "Bereich ansehen")}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Custom Special-Purpose Machine Banner */}
        <div className="mt-16 rounded-sm border border-navy-200 bg-navy-50 p-8 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="eyebrow text-bronze-600">Custom Engineering</div>
              <h3 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                {t("Does your job fit none of these?", "Passt Ihre Aufgabe zu keinem Standardbereich?")}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-graphite-600 sm:text-[15px]">
                {t(
                  "Tell us the problem. Robomec is a turnkey supplier, and we design special-purpose machines for jobs that standard machines do not cover.",
                  "Schildern Sie uns Ihre Aufgabe. Robomec ist ein schlüsselfertiger Anbieter und konstruiert Sondermaschinen für individuelle Anforderungen."
                )}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/contact?product=Special-Purpose+Machine"
                className="inline-flex h-12 items-center gap-2 rounded-sm bg-navy-900 px-6 text-sm font-semibold text-white hover:bg-navy-700"
              >
                {t("Discuss a Custom Machine", "Sondermaschine anfragen")}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
