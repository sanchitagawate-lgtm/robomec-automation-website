"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Globe,
  Menu,
  Search,
  X,
} from "lucide-react";
import { COMPANY, INDUSTRIES, PRODUCT_RANGES } from "@/data/site";
import { useLocale } from "./LocaleContext";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { locale, setLocale, t } = useLocale();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMegaOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMegaOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  const solidHeader = scrolled || !isHome || megaOpen !== null;

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const productHits = PRODUCT_RANGES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.titleDe.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.coverage.some((c) => c.toLowerCase().includes(q)) ||
        p.machines.some((m) => m.title.toLowerCase().includes(q))
    ).map((p) => ({
      type: t("Product Range", "Produktbereich"),
      title: locale === "de" ? p.titleDe : p.title,
      subtitle: locale === "de" ? p.taglineDe : p.tagline,
      href: `/products/${p.slug}`,
    }));

    const industryHits = INDUSTRIES.filter(
      (i) =>
        q &&
        (i.title.toLowerCase().includes(q) ||
          i.workpiece.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q))
    ).map((i) => ({
      type: t("Industry", "Branche"),
      title: locale === "de" ? i.titleDe : i.title,
      subtitle: locale === "de" ? i.descriptionDe : i.description,
      href: `/industries#${i.slug}`,
    }));

    const pageHits = [
      { title: t("About Us", "Über uns"), subtitle: "Founded 2021 · Chakan, Pune, India", href: "/about" },
      { title: t("Solutions", "Lösungen"), subtitle: "Turnkey concept to commissioning", href: "/solutions" },
      { title: t("Service & Support", "Service & Support"), subtitle: "Commissioning, training, remote & spare parts", href: "/services" },
      { title: t("Projects & Case Studies", "Projekte & Fallstudien"), subtitle: "500+ executed projects, 1,000+ installations", href: "/projects" },
      { title: t("News & Updates", "Neuigkeiten"), subtitle: "Compliance, global offices & updates", href: "/news" },
      { title: t("Careers", "Karriere"), subtitle: "Engineering, programming & fabrication", href: "/careers" },
      { title: t("Contact / Request a Quote", "Kontakt / Anfrage"), subtitle: COMPANY.email, href: "/contact" },
    ]
      .filter((pg) => !q || pg.title.toLowerCase().includes(q) || pg.subtitle.toLowerCase().includes(q))
      .map((pg) => ({ type: t("Page", "Seite"), ...pg }));

    return [...productHits, ...industryHits, ...pageHits].slice(0, 10);
  }, [query, locale, t]);

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(null)}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solidHeader
            ? "border-b border-graphite-200/80 bg-white/95 text-navy-900 shadow-nav backdrop-blur-md"
            : "border-b border-white/15 bg-navy-950/35 text-white backdrop-blur-sm"
        }`}
      >
        <div className="container-corp flex h-[76px] items-center justify-between gap-4">
          {/* Logo (symbol + RoboMecAutomation wordmark only) */}
          <Link
            href="/"
            aria-label="Robomec Automation Home"
            className="group flex shrink-0 items-center"
          >
            <div
              className={`flex items-center rounded-sm transition-colors ${
                solidHeader ? "bg-transparent px-0 py-1" : "bg-white px-2.5 py-1.5 shadow-sm"
              }`}
            >
              <img
                src="/images/logo.webp"
                alt="Robomec Automation"
                className="h-8 w-auto object-contain sm:h-9"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            <Link
              href="/about"
              onMouseEnter={() => setMegaOpen(null)}
              className={`whitespace-nowrap rounded-sm px-3 py-2 text-[13.5px] font-medium transition-colors ${
                pathname === "/about"
                  ? solidHeader
                    ? "text-navy-700"
                    : "text-bronze-400"
                  : solidHeader
                  ? "text-graphite-800 hover:text-navy-700"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t("About Us", "Über uns")}
            </Link>

            <div
              onMouseEnter={() => setMegaOpen("products")}
              className="relative"
            >
              <Link
                href="/products"
                className={`flex items-center gap-1 whitespace-nowrap rounded-sm px-3 py-2 text-[13.5px] font-medium transition-colors ${
                  pathname.startsWith("/products")
                    ? solidHeader
                      ? "text-navy-700"
                      : "text-bronze-400"
                    : solidHeader
                    ? "text-graphite-800 hover:text-navy-700"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {t("Products", "Produkte")}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaOpen === "products" ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </div>

            <div
              onMouseEnter={() => setMegaOpen("solutions")}
              className="relative"
            >
              <Link
                href="/solutions"
                className={`flex items-center gap-1 whitespace-nowrap rounded-sm px-3 py-2 text-[13.5px] font-medium transition-colors ${
                  pathname === "/solutions" ||
                  pathname === "/industries"
                    ? solidHeader
                      ? "text-navy-700"
                      : "text-bronze-400"
                    : solidHeader
                    ? "text-graphite-800 hover:text-navy-700"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {t("Solutions", "Lösungen")}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaOpen === "solutions" ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </div>

            <Link
              href="/projects"
              onMouseEnter={() => setMegaOpen(null)}
              className={`whitespace-nowrap rounded-sm px-3 py-2 text-[13.5px] font-medium transition-colors ${
                pathname === "/projects"
                  ? solidHeader
                    ? "text-navy-700"
                    : "text-bronze-400"
                  : solidHeader
                  ? "text-graphite-800 hover:text-navy-700"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t("Projects", "Projekte")}
            </Link>

            <Link
              href="/services"
              onMouseEnter={() => setMegaOpen(null)}
              className={`whitespace-nowrap rounded-sm px-2.5 py-2 text-[13.5px] font-medium transition-colors xl:px-3 ${
                pathname === "/services"
                  ? solidHeader
                    ? "text-navy-700"
                    : "text-bronze-400"
                  : solidHeader
                  ? "text-graphite-800 hover:text-navy-700"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t("Services", "Service")}
            </Link>

            <Link
              href="/careers"
              onMouseEnter={() => setMegaOpen(null)}
              className={`whitespace-nowrap rounded-sm px-2.5 py-2 text-[13.5px] font-medium transition-colors xl:px-3 ${
                pathname === "/careers"
                  ? solidHeader
                    ? "text-navy-700"
                    : "text-bronze-400"
                  : solidHeader
                  ? "text-graphite-800 hover:text-navy-700"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t("Careers", "Karriere")}
            </Link>

            <div
              onMouseEnter={() => setMegaOpen("company")}
              className="relative"
            >
              <Link
                href="/about"
                className={`flex items-center gap-1 whitespace-nowrap rounded-sm px-2.5 py-2 text-[13.5px] font-medium transition-colors xl:px-3 ${
                  pathname === "/news"
                    ? solidHeader
                      ? "text-navy-700"
                      : "text-bronze-400"
                    : solidHeader
                    ? "text-graphite-800 hover:text-navy-700"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {t("Company", "Unternehmen")}
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    megaOpen === "company" ? "rotate-180" : ""
                  }`}
                />
              </Link>
            </div>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className={`flex h-9 w-9 items-center justify-center rounded-sm border transition-colors ${
                solidHeader
                  ? "border-graphite-200 text-graphite-700 hover:border-navy-700 hover:text-navy-700"
                  : "border-white/20 text-white hover:border-white/50"
              }`}
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "de" : "en")}
              aria-label="Switch language"
              className={`hidden h-9 items-center gap-1.5 rounded-sm border px-2.5 font-mono text-[11px] font-semibold tracking-wider transition-colors sm:flex ${
                solidHeader
                  ? "border-graphite-200 text-navy-900 hover:border-navy-700"
                  : "border-white/20 text-white hover:border-white/50"
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{locale === "en" ? "EN" : "DE"}</span>
            </button>

            <Link
              href="/contact"
              className={`hidden items-center gap-1.5 rounded-sm px-4 py-2.5 text-[13px] font-semibold tracking-wide transition-all sm:inline-flex ${
                solidHeader
                  ? "bg-navy-900 text-white hover:bg-navy-700"
                  : "bg-bronze-500 text-white hover:bg-bronze-600"
              }`}
            >
              <span>{t("Request a Quote", "Anfrage senden")}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              className={`flex h-9 w-9 items-center justify-center rounded-sm border lg:hidden ${
                solidHeader
                  ? "border-graphite-200 text-navy-900"
                  : "border-white/25 text-white"
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menus */}
        <AnimatePresence>
          {megaOpen === "products" && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="hidden border-t border-graphite-200 bg-white text-navy-900 shadow-elevated lg:block"
            >
              <div className="container-corp grid grid-cols-12 gap-8 py-8">
                <div className="col-span-3 flex flex-col justify-between border-r border-graphite-100 pr-6">
                  <div>
                    <p className="eyebrow text-bronze-600">
                      {t("Product Portfolio", "Produktportfolio")}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy-900">
                      {t(
                        "Seven Turnkey Automation Ranges",
                        "Sieben schlüsselfertige Anlagenbereiche"
                      )}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-graphite-500">
                      {t(
                        "Engineered, fabricated and commissioned in Pune, India using CE-certified components.",
                        "Entwickelt, gefertigt und in Betrieb genommen in Pune, Indien."
                      )}
                    </p>
                  </div>
                  <Link
                    href="/products"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-bronze-600"
                  >
                    {t("View all 7 ranges", "Alle 7 Bereiche ansehen")}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="col-span-9 grid grid-cols-2 gap-x-8 gap-y-3 xl:grid-cols-3">
                  {PRODUCT_RANGES.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/products/${item.slug}`}
                      className="group flex items-start gap-3 rounded-sm border border-transparent p-2.5 transition-all hover:border-graphite-200 hover:bg-graphite-50"
                    >
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-sm bg-graphite-100">
                        <img
                          src={item.heroImage}
                          alt={item.heroAlt}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-bronze-600">
                          {item.code} / {locale === "de" ? item.categoryDe : item.category}
                        </div>
                        <div className="mt-0.5 font-display text-[13.5px] font-bold leading-snug text-navy-900 group-hover:text-navy-700">
                          {locale === "de" ? item.shortTitleDe : item.shortTitle}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {megaOpen === "solutions" && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="hidden border-t border-graphite-200 bg-white text-navy-900 shadow-elevated lg:block"
            >
              <div className="container-corp grid grid-cols-3 gap-6 py-8">
                <Link
                  href="/solutions"
                  className="group rounded-sm border border-graphite-200 p-5 transition-all hover:border-navy-700 hover:bg-navy-50/40"
                >
                  <p className="eyebrow text-bronze-600">01 / {t("Process", "Prozess")}</p>
                  <h4 className="mt-2 font-display text-lg font-bold text-navy-900 group-hover:text-navy-700">
                    {t("Turnkey Automation Solutions", "Schlüsselfertige Lösungen")}
                  </h4>
                  <p className="mt-1.5 text-sm text-graphite-500">
                    {t(
                      "From part drawing and prototyping through manufacturing and on-site commissioning.",
                      "Von Ihrer Zeichnung bis zur laufenden Maschine."
                    )}
                  </p>
                </Link>
                <Link
                  href="/industries"
                  className="group rounded-sm border border-graphite-200 p-5 transition-all hover:border-navy-700 hover:bg-navy-50/40"
                >
                  <p className="eyebrow text-bronze-600">02 / {t("Sectors", "Branchen")}</p>
                  <h4 className="mt-2 font-display text-lg font-bold text-navy-900 group-hover:text-navy-700">
                    {t("Industries We Serve", "Branchen & Werkstücke")}
                  </h4>
                  <p className="mt-1.5 text-sm text-graphite-500">
                    {t(
                      "Tanks, vessels, LSAW pipes, valves, I/H beams, wind towers and heavy fabrications.",
                      "Tanks, Rohre, Armaturen, I/H-Träger und Windtürme."
                    )}
                  </p>
                </Link>
                <Link
                  href="/services"
                  className="group rounded-sm border border-graphite-200 p-5 transition-all hover:border-navy-700 hover:bg-navy-50/40"
                >
                  <p className="eyebrow text-bronze-600">03 / {t("Lifecycle", "Lebenszyklus")}</p>
                  <h4 className="mt-2 font-display text-lg font-bold text-navy-900 group-hover:text-navy-700">
                    {t("Service & After-Sales Support", "Service & Support")}
                  </h4>
                  <p className="mt-1.5 text-sm text-graphite-500">
                    {t(
                      "Commissioning, operator training, on-site & remote support, and spare parts.",
                      "Inbetriebnahme, Schulung, Vor-Ort-, Remote-Support & Ersatzteile."
                    )}
                  </p>
                </Link>
              </div>
            </motion.div>
          )}

          {megaOpen === "company" && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="hidden border-t border-graphite-200 bg-white text-navy-900 shadow-elevated lg:block"
            >
              <div className="container-corp grid grid-cols-4 gap-6 py-8">
                {[
                  {
                    href: "/about",
                    label: t("About Robomec", "Über Robomec"),
                    desc: t("Founded 2021 in Pune. Global offices in Germany & Georgia.", "Gegründet 2021 in Pune. Standorte weltweit."),
                  },
                  {
                    href: "/projects",
                    label: t("Projects & Case Studies", "Projekte & Fallstudien"),
                    desc: t("500+ projects executed and 1,000+ installations worldwide.", "500+ Projekte und 1.000+ Installationen weltweit."),
                  },
                  {
                    href: "/news",
                    label: t("News & Updates", "Neuigkeiten"),
                    desc: t("CE progress, global presence and company announcements.", "CE-Status, Standorte und Mitteilungen."),
                  },
                  {
                    href: "/careers",
                    label: t("Careers", "Karriere"),
                    desc: t("Join ~35 engineers, programmers and fabricators.", "Bauen Sie die Maschinen der Industrie."),
                  },
                ].map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="group rounded-sm border border-graphite-200 p-4 transition-all hover:border-navy-700 hover:bg-navy-50/40"
                  >
                    <h4 className="font-display text-base font-bold text-navy-900 group-hover:text-navy-700">
                      {c.label}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-graphite-500">
                      {c.desc}
                    </p>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-graphite-200 bg-white text-navy-900 shadow-elevated lg:hidden"
            >
              <div className="container-corp flex flex-col gap-1 py-4">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="flex items-center justify-between border-b border-graphite-100 py-3 text-left font-display text-base font-bold"
                >
                  <span>{t("Products", "Produkte")}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileProductsOpen && (
                  <div className="flex flex-col gap-1 bg-graphite-50 px-3 py-2">
                    <Link
                      href="/products"
                      className="py-1.5 text-sm font-semibold text-navy-700"
                    >
                      {t("All 7 Product Ranges", "Alle 7 Produktbereiche")}
                    </Link>
                    {PRODUCT_RANGES.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/products/${item.slug}`}
                        className="py-1.5 text-sm text-graphite-700"
                      >
                        {item.code}. {locale === "de" ? item.titleDe : item.title}
                      </Link>
                    ))}
                  </div>
                )}

                {[
                  { href: "/solutions", label: t("Solutions", "Lösungen") },
                  { href: "/industries", label: t("Industries We Serve", "Branchen") },
                  { href: "/services", label: t("Services", "Service") },
                  { href: "/projects", label: t("Projects & Case Studies", "Projekte") },
                  { href: "/about", label: t("About Us", "Über uns") },
                  { href: "/news", label: t("News & Updates", "Neuigkeiten") },
                  { href: "/careers", label: t("Careers", "Karriere") },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="border-b border-graphite-100 py-3 font-display text-base font-bold text-navy-900"
                  >
                    {link.label}
                  </Link>
                ))}

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLocale(locale === "en" ? "de" : "en")}
                    className="flex h-11 items-center gap-2 rounded-sm border border-graphite-300 px-4 font-mono text-xs font-semibold"
                  >
                    <Globe className="h-4 w-4" />
                    {locale === "en" ? "Deutsch (DE)" : "English (EN)"}
                  </button>
                  <Link
                    href="/contact"
                    className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-sm bg-navy-900 px-4 text-sm font-semibold text-white"
                  >
                    {t("Request a Quote", "Anfrage senden")}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[70] flex items-start justify-center bg-navy-950/65 px-4 pt-24 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-sm border border-graphite-200 bg-white shadow-elevated"
            >
              <div className="flex items-center gap-3 border-b border-graphite-200 px-4 py-3.5">
                <Search className="h-5 w-5 text-graphite-400" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(
                    "Search machines, welding processes, industries or pages...",
                    "Maschinen, Schweißverfahren, Branchen oder Seiten suchen..."
                  )}
                  className="w-full bg-transparent text-sm text-navy-900 outline-none placeholder:text-graphite-400"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-sm border border-graphite-200 px-2 py-1 font-mono text-[10px] text-graphite-500 hover:bg-graphite-50"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-[420px] divide-y divide-graphite-100 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <p className="p-6 text-center text-sm text-graphite-500">
                    {t("No matching systems or pages found.", "Keine passenden Ergebnisse gefunden.")}
                  </p>
                ) : (
                  searchResults.map((res) => (
                    <Link
                      key={res.href + res.title}
                      href={res.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-navy-50"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-bronze-600">
                          {res.type}
                        </div>
                        <div className="truncate font-display text-sm font-bold text-navy-900">
                          {res.title}
                        </div>
                        <div className="truncate text-xs text-graphite-500">
                          {res.subtitle}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-graphite-400" />
                    </Link>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
