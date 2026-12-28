"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY, PRODUCT_RANGES } from "@/data/site";
import { useLocale } from "./LocaleContext";

export function Footer() {
  const { locale, t } = useLocale();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t("Please enter a valid work email address.", "Bitte geben Sie eine gültige E-Mail-Adresse ein."));
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-navy-950 text-white">
      {/* Top Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="container-corp grid gap-6 py-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow text-bronze-400">
              {t("Stay Informed", "Auf dem Laufenden bleiben")}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">
              {t(
                "Engineering updates from Robomec Automation",
                "Technische Updates von Robomec Automation"
              )}
            </h3>
            <p className="mt-1.5 text-sm text-graphite-300">
              {t(
                "Occasional updates on new welding systems, exhibitions and CE milestones.",
                "Gelegentliche Informationen zu neuen Anlagen, Messen und CE-Meilensteinen."
              )}
            </p>
          </div>

          <div className="lg:col-span-6 lg:flex lg:justify-end">
            {subscribed ? (
              <div className="flex items-center gap-2.5 rounded-sm border border-bronze-400/40 bg-bronze-500/10 px-4 py-3 text-sm text-bronze-100">
                <CheckCircle2 className="h-4 w-4 text-bronze-400" />
                <span>
                  {t(
                    "Thank you for subscribing (demo confirmation — connect newsletter backend before launch).",
                    "Vielen Dank für Ihre Anmeldung (Demo-Bestätigung)."
                  )}
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="w-full max-w-md"
              >
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("Enter your business email", "Ihre geschäftliche E-Mail")}
                    className="h-11 flex-1 rounded-sm border border-white/20 bg-white/5 px-4 text-sm text-white outline-none placeholder:text-graphite-400 focus:border-bronze-400"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-bronze-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-bronze-600"
                  >
                    <span>{t("Subscribe", "Anmelden")}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="container-corp grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand column */}
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-white p-1.5">
              <img
                src="/images/logo.webp"
                alt="Robomec Automation"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="font-display text-lg font-extrabold tracking-[-0.02em] text-white">
                ROBOMEC
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-graphite-300">
                AUTOMATION
              </div>
            </div>
          </Link>

          <p className="mt-5 max-w-sm text-sm leading-relaxed text-graphite-300">
            {t(
              "Turnkey welding, cutting and material handling machines, designed, fabricated and commissioned in Pune, India, for fabricators worldwide.",
              "Schlüsselfertige Schweiß-, Schneid- und Handhabungsanlagen, entwickelt und gebaut in Pune, Indien, für Fertiger weltweit."
            )}
          </p>

          <div className="mt-6 space-y-3 text-sm text-graphite-300">
            <a
              href={COMPANY.hq.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 transition-colors hover:text-white"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze-400" />
              <span>
                {COMPANY.legalName}
                <br />
                {COMPANY.hq.addressLine1}
                <br />
                {COMPANY.hq.addressLine2}
              </span>
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-2.5 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0 text-bronze-400" />
              <span>{COMPANY.email}</span>
            </a>
            <div className="flex items-center gap-2.5 text-graphite-400">
              <Phone className="h-4 w-4 shrink-0 text-bronze-400/70" />
              <span className="text-xs italic">{COMPANY.phonePlaceholder}</span>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="lg:col-span-3">
          <h4 className="eyebrow text-bronze-400">
            {t("Products", "Produkte")}
          </h4>
          <ul className="mt-5 space-y-2.5 text-sm text-graphite-300">
            {PRODUCT_RANGES.map((range) => (
              <li key={range.slug}>
                <Link
                  href={`/products/${range.slug}`}
                  className="transition-colors hover:text-white"
                >
                  {locale === "de" ? range.titleDe : range.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="lg:col-span-2">
          <h4 className="eyebrow text-bronze-400">
            {t("Company", "Unternehmen")}
          </h4>
          <ul className="mt-5 space-y-2.5 text-sm text-graphite-300">
            {[
              { href: "/about", label: t("About Us", "Über uns") },
              { href: "/solutions", label: t("Solutions", "Lösungen") },
              { href: "/industries", label: t("Industries", "Branchen") },
              { href: "/services", label: t("Services", "Service") },
              { href: "/projects", label: t("Projects", "Projekte") },
              { href: "/news", label: t("News & Updates", "Neuigkeiten") },
              { href: "/careers", label: t("Careers", "Karriere") },
              { href: "/contact", label: t("Contact", "Kontakt") },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Global Offices & Connect */}
        <div className="lg:col-span-3">
          <h4 className="eyebrow text-bronze-400">
            {t("Global Presence", "Standorte")}
          </h4>
          <div className="mt-5 space-y-3 text-sm">
            {COMPANY.offices.map((o) => (
              <div
                key={o.city}
                className="border-l border-white/15 pl-3"
              >
                <div className="font-display font-semibold text-white">
                  {o.city}
                </div>
                <div className="text-xs text-graphite-300">
                  {locale === "de" ? o.roleDe : o.role}
                </div>
              </div>
            ))}
          </div>

          <h4 className="eyebrow mt-8 text-bronze-400">
            {t("Connect", "Folgen")}
          </h4>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              { label: "LinkedIn", href: COMPANY.socials.linkedin },
              { label: "YouTube", href: COMPANY.socials.youtube },
              { label: "Facebook", href: COMPANY.socials.facebook },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-white/20 px-3 py-1.5 text-xs font-medium text-graphite-200 transition-colors hover:border-bronze-400 hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="container-corp flex flex-col items-start justify-between gap-4 py-6 text-xs text-graphite-400 sm:flex-row sm:items-center">
          <p>© 2026 {COMPANY.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t("Privacy Policy", "Datenschutz")}
            </Link>
            <Link href="/imprint" className="transition-colors hover:text-white">
              {t("Imprint", "Impressum")}
            </Link>
            <a
              href={`mailto:${COMPANY.email}`}
              className="transition-colors hover:text-white"
            >
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
