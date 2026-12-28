"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Play,
  ShieldCheck,
} from "lucide-react";
import {
  COMPANY,
  CORE_VALUES,
  INDUSTRIES,
  NEWS_UPDATES,
  PARTNER_PLACEHOLDERS,
  PROCESS_STEPS,
  PRODUCT_RANGES,
  PROJECTS_SHOWCASE,
  SERVICE_PILLARS,
  TESTIMONIAL_PLACEHOLDERS,
  VIDEO_SHOWCASE,
  WHY_CHOOSE_US,
} from "@/data/site";
import { useLocale } from "./LocaleContext";
import { AccentLine, Reveal, SectionHeader } from "./Motion";
import { CtaBand } from "./CtaBand";
import { VideoModal } from "./VideoModal";

const CATEGORIES = ["All", "Welding", "Cutting", "Handling", "Wind Energy"] as const;

export function HomeClient() {
  const { locale, t } = useLocale();
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    embedId: string;
    youtubeUrl: string;
  } | null>(null);
  const [activeIndustry, setActiveIndustry] = useState(INDUSTRIES[0]);

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCT_RANGES
      : PRODUCT_RANGES.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* 1. FULL-VIEWPORT HERO BANNER */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-navy-950 text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/robot-station-two-tone.jpg"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        >
          <source src="/videos/hero-robot.mp4" type="video/mp4" />
        </video>

        {/* Refined architectural scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-950/68 to-navy-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/55" />
        <div className="hairline-grid-dark absolute inset-0 opacity-40" />

        <div className="container-corp relative flex flex-1 flex-col justify-center pb-12 pt-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 border-l-2 border-bronze-400 pl-3"
            >
              <span className="eyebrow text-bronze-400">
                {t(
                  "Founded in 2021 · Chakan, Pune, India",
                  "Gegründet 2021 · Chakan, Pune, Indien"
                )}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-5xl font-extrabold leading-[1.03] tracking-[-0.035em] sm:text-6xl lg:text-[4.75rem]"
            >
              {t("Welding.", "Schweißen.")}{" "}
              <span className="text-bronze-400">{t("Cutting.", "Schneiden.")}</span>
              <br />
              {t("Handling.", "Handhaben.")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-graphite-200 sm:text-lg"
            >
              {t(
                "We design, manufacture and commission turnkey automated systems around your parts — from the first drawing to full production worldwide.",
                "Wir entwickeln, fertigen und installieren schlüsselfertige Automationssysteme rund um Ihre Bauteile – von der ersten Zeichnung bis zur Inbetriebnahme weltweit."
              )}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-sm bg-bronze-500 px-6 text-sm font-semibold text-white transition-colors hover:bg-bronze-600"
              >
                <span>{t("Request a Quote", "Angebot anfordern")}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#offerings"
                className="inline-flex h-12 items-center gap-2 rounded-sm border border-white/30 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/15"
              >
                <span>{t("See All Ranges", "Alle Bereiche")}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Hero Bottom Stats Strip (Geon-inspired anchor bar) */}
        <div className="relative border-t border-white/15 bg-navy-950/75 backdrop-blur-md">
          <div className="container-corp grid grid-cols-2 divide-y divide-white/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {COMPANY.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-5 ${i % 2 === 1 ? "pl-5 lg:pl-7" : ""} ${i > 0 ? "lg:pl-7" : ""} pr-5`}
              >
                <div className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-bronze-400">
                  {locale === "de" ? stat.labelDe : stat.label}
                </div>
                <div className="mt-0.5 hidden text-[11px] text-graphite-300 sm:block">
                  {stat.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="relative bg-white py-20 sm:py-28">
        <div className="container-corp grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeader
                eyebrow={t("Who We Are", "Über uns")}
                title={t(
                  "Shaping the Future of Industrial Welding & Fabrication Automation",
                  "Schlüsselfertige Automation aus einer Hand in Pune, Indien"
                )}
                description={t(
                  "Robomec Automation Private Limited (RAPL) designs, builds and commissions turnkey systems for robotic welding, SAW/MIG/TIG automation, I/H beam and LSAW/HSAW pipe welding, wind tower door fabrication, thermal cutting and heavy material handling.",
                  "Robomec Automation Private Limited (RAPL) konstruiert, baut und installiert schlüsselfertige Anlagen für Roboterschweißen, UP/MIG/WIG-Automation, Träger- und Rohrschweißen, Windturmtüren, thermisches Schneiden und Schwerlast-Handhabung."
                )}
              />

              <p className="mt-5 text-sm leading-relaxed text-graphite-600 sm:text-[15px]">
                {t(
                  "We build every machine inside our own factory in Chakan, Pune, India, and install it directly at your site. Supported by offices in Germany and Tbilisi, Georgia, we serve fabricators across Europe, the Middle East, South America and Asia.",
                  "Jede Anlage entsteht in unserem eigenen Werk in Chakan, Pune, Indien, und wird durch unser eigenes Team weltweit installiert und in Betrieb genommen."
                )}
              </p>

              <div className="mt-7 flex items-start gap-3 rounded-sm border border-graphite-200 bg-graphite-50 p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" />
                <p className="text-xs leading-relaxed text-graphite-600 sm:text-[13px]">
                  <strong className="font-semibold text-navy-900">CE Marking:</strong>{" "}
                  {locale === "de" ? COMPANY.ceStatementDe : COMPANY.ceStatement}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-display text-sm font-bold text-navy-900 transition-colors hover:text-bronze-600"
                >
                  <span>{t("Read the Robomec Story", "Mehr über Robomec")}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 text-sm font-medium text-graphite-500 transition-colors hover:text-navy-700"
                >
                  <span>{t("How we engineer turnkey lines", "Unser Engineering-Prozess")}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative">
                <div className="overflow-hidden rounded-sm border border-graphite-200 bg-graphite-100">
                  <img
                    src="/images/steel_bar_heated.jpg"
                    alt="Precision heat-tinted steel workpiece representing industrial metallurgy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 left-5 right-5 rounded-sm border border-graphite-200 bg-white p-5 shadow-elevated sm:left-auto sm:right-6 sm:w-72">
                  <div className="eyebrow text-bronze-600">Single-Source OEM</div>
                  <div className="mt-1.5 font-display text-lg font-bold text-navy-900">
                    {t("Pune · Germany · Georgia", "Pune · Deutschland · Georgien")}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-graphite-500">
                    {t(
                      "Zero hand-offs between design, prototyping, fabrication and site commissioning.",
                      "Keine Schnittstellenverluste zwischen Engineering, Fertigung und Montage."
                    )}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE PILLARS (Geon "Bridge The Future" inspired) */}
      <section className="border-y border-graphite-200 bg-graphite-50 py-20 sm:py-24">
        <div className="container-corp">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <SectionHeader
                eyebrow={t("Our Philosophy", "Unsere Werte")}
                title={t(
                  "Engineering Built on Four Principles",
                  "Vier Prinzipien für jede Maschine"
                )}
                description={t(
                  "Every automated cell and heavy-duty manipulator we deliver reflects our commitment to long-term customer value.",
                  "Jede Zelle und jede Schwerlastanlage folgt klaren Grundsätzen für langfristigen Kundennutzen."
                )}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {CORE_VALUES.map((val, i) => (
                <Reveal key={val.title} delay={i * 0.06}>
                  <div className="group h-full rounded-sm border border-graphite-200 bg-white p-6 transition-all hover:border-navy-700 hover:shadow-subtle">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl font-extrabold leading-none text-bronze-500">
                        {val.letter}
                      </span>
                      <AccentLine className="flex-1" color="bg-graphite-200 group-hover:bg-navy-700 transition-colors" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy-900">
                      {locale === "de" ? val.titleDe : val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-graphite-500">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US ("The Robomec Edge") */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("Why Choose Us", "Ihre Vorteile")}
            title={t("What You Can Count On", "Worauf Sie sich verlassen können")}
            description={t(
              "Practical advantages that reduce project risk from initial concept through years of shop-floor production.",
              "Klare Vorteile, die Projektrisiken von der Konzeptphase bis in den Dauerbetrieb minimieren."
            )}
          />

          <div className="mt-12 grid gap-px border border-graphite-200 bg-graphite-200 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, i) => (
              <Reveal key={item.number} delay={i * 0.06} className="bg-white p-7">
                <div className="font-mono text-xs font-semibold text-bronze-600">
                  {item.number} /
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy-900">
                  {locale === "de" ? item.titleDe : item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite-500">
                  {locale === "de" ? item.descriptionDe : item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE OFFERINGS / FEATURED PRODUCT RANGES */}
      <section
        id="offerings"
        className="scroll-mt-20 border-t border-graphite-200 bg-graphite-50 py-20 sm:py-28"
      >
        <div className="container-corp">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={t("Product Portfolio", "Produktbereiche")}
              title={t("Our Core Automation Ranges", "Unsere sieben Anlagenbereiche")}
              description={t(
                "Explore our seven specialized ranges of robotic welding, submerged arc, thermal cutting and heavy handling machinery.",
                "Entdecken Sie unsere sieben spezialisierten Produktbereiche für Schweißen, Schneiden und Handhaben."
              )}
            />

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                    selectedCategory === cat
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-graphite-200 bg-white text-graphite-600 hover:border-navy-700 hover:text-navy-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((range, i) => (
              <Reveal key={range.slug} delay={i * 0.04}>
                <Link
                  href={`/products/${range.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-graphite-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-navy-700 hover:shadow-elevated"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-graphite-100">
                    <img
                      src={range.heroImage}
                      alt={range.heroAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3 rounded-sm bg-navy-950/85 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white backdrop-blur-sm">
                      {range.code} · {locale === "de" ? range.categoryDe : range.category}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold leading-snug text-navy-900 group-hover:text-navy-700">
                      {locale === "de" ? range.titleDe : range.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-graphite-500">
                      {locale === "de" ? range.taglineDe : range.tagline}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-graphite-100 pt-4 text-xs font-semibold uppercase tracking-wider text-navy-700">
                      <span>{t("Explore range", "Details ansehen")}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-sm border border-graphite-200 bg-white px-6 py-5">
            <p className="text-sm text-graphite-600">
              <strong className="font-semibold text-navy-900">
                {t("Need a special-purpose machine?", "Speziallösung benötigt?")}
              </strong>{" "}
              {t(
                "Bring us your task — we engineer custom automation around workpieces standard machines cannot handle.",
                "Beschreiben Sie Ihre Aufgabe – wir konstruieren Sondermaschinen nach Maß."
              )}
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-bronze-600"
            >
              <span>{t("View complete catalog", "Gesamtkatalog")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. INDUSTRIES & WORKPIECES WE SERVE */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("Industries We Serve", "Branchen & Werkstücke")}
            title={t(
              "What We Cut, Weld and Handle",
              "Was wir schneiden, schweißen und handhaben"
            )}
            description={t(
              "Select your workpiece or industry sector to match it directly to the right Robomec automation system.",
              "Wählen Sie Ihr Werkstück oder Ihre Branche, um die passende Robomec-Anlage zu finden."
            )}
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Selector list */}
            <div className="divide-y divide-graphite-200 border-y border-graphite-200 lg:col-span-5">
              {INDUSTRIES.map((ind, idx) => {
                const active = activeIndustry.slug === ind.slug;
                return (
                  <button
                    key={ind.slug}
                    type="button"
                    onClick={() => setActiveIndustry(ind)}
                    onMouseEnter={() => setActiveIndustry(ind)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors ${
                      active
                        ? "bg-navy-900 text-white"
                        : "bg-white text-navy-900 hover:bg-graphite-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[11px] ${
                          active ? "text-bronze-400" : "text-graphite-400"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="font-display text-[15px] font-bold">
                          {locale === "de" ? ind.titleDe : ind.title}
                        </div>
                        <div
                          className={`text-xs ${
                            active ? "text-graphite-300" : "text-graphite-500"
                          }`}
                        >
                          {ind.workpiece}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-bronze-400" : "text-graphite-300"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Preview Panel */}
            <div className="lg:col-span-7">
              <div className="sticky top-28 overflow-hidden rounded-sm border border-graphite-200 bg-graphite-50">
                <div className="relative aspect-[16/10] bg-graphite-200">
                  <img
                    src={activeIndustry.image}
                    alt={activeIndustry.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent p-6 text-white">
                    <div className="eyebrow text-bronze-400">
                      {activeIndustry.workpiece}
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-bold">
                      {locale === "de" ? activeIndustry.titleDe : activeIndustry.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-sm leading-relaxed text-graphite-600 sm:text-[15px]">
                    {locale === "de"
                      ? activeIndustry.descriptionDe
                      : activeIndustry.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeIndustry.applications.map((app) => (
                      <span
                        key={app}
                        className="rounded-sm border border-graphite-200 bg-white px-3 py-1.5 text-xs font-medium text-navy-900"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-graphite-200 pt-5">
                    <Link
                      href={`/products/${activeIndustry.relatedProductSlug}`}
                      className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
                    >
                      <span>{t("View matching system", "Passendes System")}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/industries"
                      className="text-sm font-semibold text-navy-700 hover:text-bronze-600"
                    >
                      {t("All industries", "Alle Branchen")} →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GLOBAL IMPACT & VERIFIED STATS (Geon Sustainability dark band inspired) */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
        <div className="hairline-grid-dark absolute inset-0" />
        <div className="container-corp relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeader
                dark
                eyebrow={t("Global Footprint", "Weltweite Präsenz")}
                title={t(
                  "Built in Pune. Operating Across Four Continents.",
                  "Gefertigt in Pune. Weltweit im Einsatz."
                )}
                description={t(
                  "From our headquarters and factory in Chakan, Pune, India, we deliver turnkey machinery supported by our European office in Germany and regional office in Tbilisi, Georgia.",
                  "Aus unserem Werk in Chakan, Pune, beliefern wir Fertiger in Europa, dem Nahen Osten, Südamerika und Asien."
                )}
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {COMPANY.markets.map((m) => (
                  <span
                    key={m}
                    className="rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-graphite-200"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {COMPANY.offices.map((office, i) => (
                <Reveal key={office.city} delay={i * 0.08}>
                  <div className="flex h-full flex-col rounded-sm border border-white/15 bg-white/[0.04] p-6 backdrop-blur-sm">
                    <MapPin className="h-5 w-5 text-bronze-400" />
                    <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-bronze-400">
                      {locale === "de" ? office.roleDe : office.role}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {office.city}
                    </h3>
                    <p className="mt-2.5 flex-1 text-xs leading-relaxed text-graphite-300">
                      {office.details}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. TECHNOLOGY, INNOVATION & 4-STEP PROCESS */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("Technology & Process", "Prozess & Innovation")}
            title={t(
              "From Your Drawing to a Running Machine",
              "Von Ihrer Zeichnung zur laufenden Maschine"
            )}
            description={t(
              "One engineering team executes every phase in-house, ensuring accountability from initial concept through on-site operator training.",
              "Ein Team übernimmt jeden Schritt – so haben Sie nur einen Ansprechpartner bis zur Übergabe."
            )}
          />

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-0 right-0 top-[26px] hidden h-px bg-graphite-200 lg:block" />
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.08} className="relative">
                <div className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-sm border border-navy-900 bg-navy-900 font-mono text-sm font-semibold text-white">
                  {s.step}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                  {locale === "de" ? s.titleDe : s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-graphite-500">
                  {locale === "de" ? s.descriptionDe : s.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. END-TO-END LIFECYCLE SERVICES */}
      <section className="border-t border-graphite-200 bg-graphite-50 py-20 sm:py-24">
        <div className="container-corp">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow={t("Lifecycle Support", "Service & Support")}
              title={t(
                "End-to-End Service, Across the Machine Lifecycle",
                "Service über den gesamten Maschinenlebenszyklus"
              )}
              description={t(
                "Robomec stays with every machine after delivery — supporting your operators, uptime and spare-parts needs worldwide.",
                "Robomec bleibt auch nach der Auslieferung Ihr Partner für Betrieb, Diagnose und Ersatzteile."
              )}
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-navy-900 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
            >
              {t("View service details", "Service-Details")}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_PILLARS.map((svc, i) => (
              <Reveal key={svc.title} delay={i * 0.05}>
                <div className="flex h-full flex-col rounded-sm border border-graphite-200 bg-white p-5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-bronze-600">
                    {locale === "de" ? svc.phaseDe : svc.phase}
                  </span>
                  <h3 className="mt-2.5 font-display text-base font-bold text-navy-900">
                    {locale === "de" ? svc.titleDe : svc.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-graphite-500">
                    {locale === "de" ? svc.descriptionDe : svc.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SEE THE MACHINES RUNNING (VIDEOS) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-corp">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow={t("Video Showcase", "Maschinen im Einsatz")}
              title={t("See the Machines Running", "Die Maschinen im Einsatz")}
              description={t(
                "Real shop-floor footage from Robomec Automation's official YouTube channel. Videos load only when you click play.",
                "Originale Videos vom offiziellen YouTube-Kanal von Robomec Automation."
              )}
            />
            <a
              href={COMPANY.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy-700 hover:text-bronze-600"
            >
              {t("More on YouTube", "Mehr auf YouTube")}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VIDEO_SHOWCASE.map((vid, i) => (
              <Reveal key={vid.id} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveVideo({
                      title: locale === "de" ? vid.titleDe : vid.title,
                      embedId: vid.embedId,
                      youtubeUrl: vid.youtubeUrl,
                    })
                  }
                  className="group w-full overflow-hidden rounded-sm border border-graphite-200 bg-graphite-50 text-left transition-all hover:border-navy-700 hover:shadow-elevated"
                >
                  <div className="relative aspect-video overflow-hidden bg-navy-950">
                    <img
                      src={vid.thumb}
                      alt={vid.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:opacity-85"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-navy-950/25 transition-colors group-hover:bg-navy-950/40">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-bronze-500 text-white shadow-lg transition-transform group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="eyebrow text-bronze-600">{vid.category}</div>
                    <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
                      {locale === "de" ? vid.titleDe : vid.title}
                    </h3>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. PROJECTS / CASE STUDIES HIGHLIGHT */}
      <section className="border-t border-graphite-200 bg-graphite-50 py-20 sm:py-24">
        <div className="container-corp">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow={t("Projects & Builds", "Projekte")}
              title={t("Selected Systems & Machine Highlights", "Ausgewählte Anlagen & Projekte")}
              description={t(
                "Photographed machines and station configurations built by Robomec Automation. Client names are omitted where confidential.",
                "Fotografierte Anlagen und Systemkonfigurationen von Robomec Automation."
              )}
            />
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-bronze-600"
            >
              {t("View all projects", "Alle Projekte")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PROJECTS_SHOWCASE.slice(0, 3).map((proj, i) => (
              <Reveal key={proj.id} delay={i * 0.06}>
                <Link
                  href={`/projects#${proj.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-graphite-200 bg-white transition-all hover:border-navy-700 hover:shadow-subtle"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-graphite-100">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-bronze-600">
                      {proj.tag}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy-900">
                      {proj.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite-500">
                      {proj.scope}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. TESTIMONIALS & TRUSTED PARTNERS (Transparent Editable Placeholders) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow={t("Client Voices & Partners", "Referenzen & Partner")}
            title={t(
              "Trusted by Fabricators Worldwide",
              "Vertrauen von Fertigern weltweit"
            )}
            description={t(
              "Note: Customer quotes and partner logos below are clearly labeled editable placeholders — replace with approved testimonials before launch.",
              "Hinweis: Zitate und Partner-Logos sind klar markierte Platzhalter für freigegebene Referenzen."
            )}
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIAL_PLACEHOLDERS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-dashed border-graphite-300 bg-graphite-50 p-6"
              >
                <p className="text-sm italic leading-relaxed text-graphite-600">
                  “{item.quote}”
                </p>
                <div className="mt-6 border-t border-graphite-200 pt-4">
                  <div className="font-display text-sm font-bold text-navy-900">
                    {item.author}
                  </div>
                  <div className="text-xs text-graphite-500">
                    {item.role} · {item.company}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNER_PLACEHOLDERS.map((p) => (
              <div
                key={p}
                className="flex h-16 items-center justify-center rounded-sm border border-dashed border-graphite-200 bg-white px-3 text-center font-mono text-[10px] text-graphite-400"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. LATEST NEWS & UPDATES */}
      <section className="border-t border-graphite-200 bg-graphite-50 py-20 sm:py-24">
        <div className="container-corp">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow={t("News & Updates", "Neuigkeiten")}
              title={t("Latest From Robomec Automation", "Aktuelles von Robomec")}
            />
            <Link
              href="/news"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy-900 hover:text-bronze-600"
            >
              {t("View all updates", "Alle Meldungen")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {NEWS_UPDATES.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.06}>
                <Link
                  href={post.href}
                  className={`group flex h-full flex-col overflow-hidden rounded-sm border bg-white transition-all hover:shadow-subtle ${
                    post.isEditable
                      ? "border-dashed border-graphite-300"
                      : "border-graphite-200 hover:border-navy-700"
                  }`}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-graphite-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                      <span className="text-bronze-600">{post.category}</span>
                      <span className="text-graphite-400">{post.date}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-navy-900 group-hover:text-navy-700">
                      {post.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite-500">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 14. CONTACT CTA BAND */}
      <CtaBand />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
