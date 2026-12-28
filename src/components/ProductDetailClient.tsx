"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Play,
  X,
} from "lucide-react";
import type { ProductRange } from "@/data/site";
import { PRODUCT_RANGES } from "@/data/site";
import { useLocale } from "./LocaleContext";
import { VideoModal } from "./VideoModal";
import { SectionHeader } from "./Motion";

export function ProductDetailClient({ product }: { product: ProductRange }) {
  const { locale, t } = useLocale();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption?: string } | null>(null);
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    embedId: string;
    youtubeUrl: string;
  } | null>(null);

  const otherRanges = PRODUCT_RANGES.filter((r) => r.slug !== product.slug);

  const extractYtId = (url: string) => {
    const m = url.match(/v=([^&]+)/);
    return m ? m[1] : "";
  };

  return (
    <>
      {/* Overview + Specs */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-corp grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-graphite-200 bg-graphite-100">
              <img
                src={product.heroImage}
                alt={product.heroAlt}
                className="aspect-[16/10] w-full cursor-zoom-in object-cover"
                onClick={() => setLightbox({ src: product.heroImage, alt: product.heroAlt })}
              />
            </div>

            <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-graphite-600">
              {(locale === "de" ? product.summaryDe : product.summary).map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {/* Key Specs */}
            <div className="overflow-hidden rounded-sm border border-graphite-200 bg-white">
              <div className="bg-navy-900 px-6 py-4 text-white">
                <div className="eyebrow text-bronze-400">Range {product.code}</div>
                <h2 className="mt-1 font-display text-lg font-bold">
                  {t("Technical Highlights", "Technische Merkmale")}
                </h2>
              </div>
              <dl className="divide-y divide-graphite-100">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="px-6 py-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-graphite-500">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-navy-900">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* What the range covers */}
            <div className="rounded-sm border border-graphite-200 bg-graphite-50 p-6">
              <h3 className="font-display text-base font-bold text-navy-900">
                {t("What the Range Covers", "Leistungsumfang")}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-graphite-700">
                {(locale === "de" ? product.coverageDe : product.coverage).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?product=${encodeURIComponent(product.title)}`}
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-navy-900 px-5 text-sm font-semibold text-white hover:bg-navy-700"
              >
                {t("Request a Quote for This Range", "Angebot für diesen Bereich")}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Machine Types & Galleries */}
      <section className="border-y border-graphite-200 bg-graphite-50 py-16 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("Equipment Lineup", "Maschinentypen")}
            title={t("Machine Types & Shop Views", "Maschinentypen & Ansichten")}
            description={t(
              "Click any image to inspect equipment geometry and build details.",
              "Klicken Sie auf ein Bild für die Großansicht."
            )}
          />

          <div className="mt-12 space-y-14">
            {product.machines.map((machine) => (
              <div key={machine.title}>
                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl font-bold text-navy-900">
                    {machine.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-600">
                    {machine.description}
                  </p>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {machine.images.map((img) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setLightbox(img)}
                      className="group overflow-hidden rounded-sm border border-graphite-200 bg-white text-left transition-all hover:border-navy-700 hover:shadow-subtle"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-graphite-100">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      {img.caption && (
                        <div className="p-3.5 text-xs text-graphite-600">{img.caption}</div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Videos */}
      {product.videos && product.videos.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="container-corp">
            <SectionHeader
              eyebrow={t("In Operation", "Videos")}
              title={t("Videos From This Range", "Videos aus diesem Bereich")}
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {product.videos.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() =>
                    setActiveVideo({
                      title: v.title,
                      embedId: extractYtId(v.url),
                      youtubeUrl: v.url,
                    })
                  }
                  className="group overflow-hidden rounded-sm border border-graphite-200 bg-graphite-50 text-left hover:border-navy-700"
                >
                  <div className="relative aspect-video overflow-hidden bg-navy-950">
                    <img
                      src={v.thumb}
                      alt={v.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-navy-950/30">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-bronze-500 text-white">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </div>
                    </div>
                  </div>
                  <div className="p-4 font-display text-sm font-bold text-navy-900">
                    {v.title}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="border-t border-graphite-200 bg-white py-16 sm:py-20">
        <div className="container-corp grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="FAQ"
              title={t("Questions Buyers Ask", "Häufige Fragen")}
            />
          </div>
          <div className="divide-y divide-graphite-200 border-y border-graphite-200 lg:col-span-8">
            {product.faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-navy-900">{f.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-graphite-500 transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-5 text-sm leading-relaxed text-graphite-600">{f.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Product Ranges */}
      <section className="border-t border-graphite-200 bg-graphite-50 py-16">
        <div className="container-corp">
          <h3 className="eyebrow text-bronze-600">
            {t("Explore Other Ranges", "Weitere Bereiche")}
          </h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherRanges.map((r) => (
              <Link
                key={r.slug}
                href={`/products/${r.slug}`}
                className="flex items-center justify-between rounded-sm border border-graphite-200 bg-white px-4 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-700 hover:text-navy-700"
              >
                <span>
                  <span className="mr-2 font-mono text-xs text-bronze-600">{r.code}</span>
                  {locale === "de" ? r.shortTitleDe : r.shortTitle}
                </span>
                <ArrowUpRight className="h-4 w-4 text-graphite-400" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Image Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
        >
          <div onClick={(e) => e.stopPropagation()} className="relative max-w-5xl">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close lightbox"
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-sm border border-white/25 text-white hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[82vh] w-auto rounded-sm object-contain"
            />
            {lightbox.caption && (
              <p className="mt-3 text-center text-sm text-graphite-200">{lightbox.caption}</p>
            )}
          </div>
        </div>
      )}

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
