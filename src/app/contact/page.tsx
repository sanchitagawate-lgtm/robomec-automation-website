import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { ContactFormClient } from "@/components/ContactFormClient";
import { ContactFaq } from "@/components/ContactFaq";
import { SectionHeader } from "@/components/Motion";

export const metadata = {
  title: "Contact & Request a Quote | Robomec Automation",
  description:
    "Request a quote for robotic welding, SAW/MIG/TIG automation, I/H beam welding, pipe welding, wind tower door fabrication, thermal cutting or material handling.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & RFQ"
        title="Request a Quote"
        description="Tell us what you need to weld, cut or handle. The more you share about your parts, the better our engineering proposal."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-corp grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-navy-900">Your Enquiry</h2>
            <p className="mt-2 text-sm text-graphite-500">
              Complete the form below or write directly to{" "}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-navy-700 underline">
                {COMPANY.email}
              </a>
              .
            </p>
            <div className="mt-8 rounded-sm border border-graphite-200 bg-graphite-50 p-6 sm:p-8">
              <ContactFormClient />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-graphite-200 bg-white p-6">
              <h3 className="eyebrow text-bronze-600">What to Include</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-graphite-700">
                {[
                  "Part drawings or sketches",
                  "Material and thickness",
                  "The volumes you plan to run",
                  "Standards or codes the work must meet",
                  "Where the machine will be installed",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm bg-navy-900 p-6 text-white">
              <h3 className="eyebrow text-bronze-400">Our Offices</h3>
              <div className="mt-5 space-y-5 text-sm">
                {COMPANY.offices.map((o) => (
                  <div key={o.city} className="border-l border-white/20 pl-4">
                    <div className="font-display text-base font-bold text-white">{o.city}</div>
                    <div className="text-xs text-bronze-400">{o.role}</div>
                    <p className="mt-1 text-xs leading-relaxed text-graphite-300">{o.address}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-sm">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-2.5 text-white hover:text-bronze-400"
                >
                  <Mail className="h-4 w-4 text-bronze-400" />
                  {COMPANY.email}
                </a>
                <a
                  href={COMPANY.hq.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-graphite-300 hover:text-white"
                >
                  <MapPin className="h-4 w-4 text-bronze-400" />
                  View Pune Factory on Google Maps
                </a>
                <div className="flex items-center gap-2.5 text-xs italic text-graphite-400">
                  <Phone className="h-4 w-4 text-bronze-400/70" />
                  {COMPANY.phonePlaceholder}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-graphite-200 bg-graphite-50 py-16 sm:py-24">
        <div className="container-corp grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="FAQ" title="Questions Buyers Ask" />
          </div>
          <div className="lg:col-span-8">
            <ContactFaq />
          </div>
        </div>
      </section>
    </>
  );
}
