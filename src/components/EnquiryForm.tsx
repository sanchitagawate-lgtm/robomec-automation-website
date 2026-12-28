"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { COMPANY, PRODUCT_RANGES } from "@/data/site";
import { useLocale } from "./LocaleContext";

export function EnquiryForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const { t } = useLocale();
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    product: defaultProduct,
    material: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = t("Full name is required.", "Name ist erforderlich.");
    if (!form.company.trim()) next.company = t("Company name is required.", "Unternehmen ist erforderlich.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = t("Enter a valid email address.", "Gültige E-Mail-Adresse eingeben.");
    if (!form.message.trim() || form.message.trim().length < 15)
      next.message = t(
        "Please describe your part, material, thickness or automation goal (at least 15 characters).",
        "Bitte beschreiben Sie Ihre Aufgabe (mindestens 15 Zeichen)."
      );
    if (!form.consent)
      next.consent = t(
        "Please accept the privacy terms to submit your enquiry.",
        "Bitte bestätigen Sie den Datenschutzhinweis."
      );
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-sm border border-navy-200 bg-navy-50 p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-navy-700" />
          <div>
            <h3 className="font-display text-xl font-bold text-navy-900">
              {t("Enquiry validated and ready to send", "Anfrage erfolgreich erfasst")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-graphite-600">
              {t(
                `Thank you, ${form.name}. Connect this form endpoint to your CRM, Tally form or email API before production launch. In the meantime, you can also email your drawings directly to `,
                `Vielen Dank, ${form.name}. Verbinden Sie dieses Formular vor dem Livegang mit Ihrem CRM oder E-Mail-Endpunkt. Sie können Zeichnungen auch direkt senden an `
              )}
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Enquiry from ${form.company} — ${form.product || "Automation System"}`)}`}
                className="font-semibold text-navy-700 underline"
              >
                {COMPANY.email}
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`RFQ: ${form.product || "Industrial Automation"} - ${form.company}`)}&body=${encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nCountry: ${form.country}\nPhone: ${form.phone}\nProduct: ${form.product}\nMaterial/Thickness: ${form.material}\n\nDetails:\n${form.message}`)}`}
                className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-700"
              >
                <Mail className="h-4 w-4" />
                {t("Open in Email Client", "Im E-Mail-Programm öffnen")}
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    company: "",
                    email: "",
                    phone: "",
                    country: "",
                    product: "",
                    material: "",
                    message: "",
                    consent: false,
                  });
                }}
                className="rounded-sm border border-graphite-300 bg-white px-4 py-2.5 text-sm font-medium text-navy-900 hover:bg-graphite-50"
              >
                {t("Send another enquiry", "Weitere Anfrage")}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-graphite-600">
            {t("Full Name *", "Vollständiger Name *")}
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Rajesh Kulkarni"
            className="h-11 w-full rounded-sm border border-graphite-200 bg-white px-3.5 text-sm text-navy-900 outline-none focus:border-navy-700"
          />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-graphite-600">
            {t("Company *", "Unternehmen *")}
          </label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company name"
            className="h-11 w-full rounded-sm border border-graphite-200 bg-white px-3.5 text-sm text-navy-900 outline-none focus:border-navy-700"
          />
          {errors.company && <p className="mt-1 text-xs text-red-600">{errors.company}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-graphite-600">
            {t("Business Email *", "Geschäftliche E-Mail *")}
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="h-11 w-full rounded-sm border border-graphite-200 bg-white px-3.5 text-sm text-navy-900 outline-none focus:border-navy-700"
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-graphite-600">
            {t("Phone / Country", "Telefon / Land")}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+49 / +91 ..."
              className="h-11 w-full rounded-sm border border-graphite-200 bg-white px-3 text-sm text-navy-900 outline-none focus:border-navy-700"
            />
            <input
              type="text"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              placeholder="Country"
              className="h-11 w-full rounded-sm border border-graphite-200 bg-white px-3 text-sm text-navy-900 outline-none focus:border-navy-700"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-graphite-600">
            {t("Product Range of Interest", "Produktbereich")}
          </label>
          <select
            value={form.product}
            onChange={(e) => setForm({ ...form, product: e.target.value })}
            className="h-11 w-full rounded-sm border border-graphite-200 bg-white px-3 text-sm text-navy-900 outline-none focus:border-navy-700"
          >
            <option value="">{t("Select a product range (optional)", "Produktbereich wählen (optional)")}</option>
            {PRODUCT_RANGES.map((p) => (
              <option key={p.slug} value={p.title}>
                {p.code}. {p.title}
              </option>
            ))}
            <option value="Special-Purpose Machine">Special-Purpose Machine / Custom</option>
            <option value="Service / Spare Parts">Service / Spare Parts</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-graphite-600">
            {t("Material & Thickness / Volumes", "Material, Dicke & Stückzahl")}
          </label>
          <input
            type="text"
            value={form.material}
            onChange={(e) => setForm({ ...form, material: e.target.value })}
            placeholder="e.g. Carbon steel 12–40 mm, 20 units/shift"
            className="h-11 w-full rounded-sm border border-graphite-200 bg-white px-3.5 text-sm text-navy-900 outline-none focus:border-navy-700"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-graphite-600">
          {t("Project Description & Requirements *", "Projektbeschreibung *")}
        </label>
        <textarea
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={t(
            "Tell us what you need to weld, cut or handle, codes/standards to meet, and where the machine will be installed.",
            "Beschreiben Sie Ihre Bauteile, Normen und den geplanten Installationsstandort."
          )}
          className="w-full rounded-sm border border-graphite-200 bg-white p-3.5 text-sm text-navy-900 outline-none focus:border-navy-700"
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs text-graphite-600">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded-sm border-graphite-300 text-navy-900"
          />
          <span>
            {t(
              "I agree that my enquiry details may be used to prepare a proposal in accordance with the ",
              "Ich stimme zu, dass meine Angaben zur Angebotserstellung verarbeitet werden gemäß "
            )}
            <a href="/privacy" className="font-semibold text-navy-700 underline">
              {t("Privacy Policy", "Datenschutzerklärung")}
            </a>
            .
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-navy-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-navy-700 sm:w-auto"
      >
        <span>{t("Submit Enquiry", "Anfrage absenden")}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
