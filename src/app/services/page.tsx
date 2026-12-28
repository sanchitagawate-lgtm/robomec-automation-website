import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { COMPANY, SERVICE_PILLARS } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal, SectionHeader } from "@/components/Motion";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "Service & Support | Robomec Automation",
  description:
    "Commissioning, operator training, on-site support, remote diagnostics and spare parts for every Robomec Automation machine.",
};

export default function ServicesPage() {
  const handover = SERVICE_PILLARS.filter((s) => s.phase === "At Handover");
  const running = SERVICE_PILLARS.filter((s) => s.phase !== "At Handover");

  return (
    <>
      <PageHero
        eyebrow="Lifecycle Service"
        title="Service and Support"
        description="Robomec stays with the machine after delivery — from commissioning and operator training to on-site service, remote diagnostics and spare parts."
        breadcrumbs={[{ label: "Services" }]}
        image="/images/steel_bar_heated.jpg"
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow="Phase 01"
            title="At Handover"
            description="Ensuring a safe, smooth ramp-up from factory shipment to full production at your facility."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {handover.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="h-full rounded-sm border border-graphite-200 bg-graphite-50 p-8">
                  <span className="eyebrow text-bronze-600">{s.phase}</span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-graphite-600">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeader
              eyebrow="Phase 02"
              title="While the Machine Runs"
              description="Responsive support to keep uptime high and downtime short across Europe, the Middle East, South America and Asia."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {running.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.06}>
                  <div className="h-full rounded-sm border border-graphite-200 bg-white p-7 shadow-subtle">
                    <span className="eyebrow text-bronze-600">{s.phase}</span>
                    <h3 className="mt-2 font-display text-xl font-bold text-navy-900">{s.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-graphite-600">
                      {s.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-graphite-200 bg-graphite-50 py-20">
        <div className="container-corp grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Rapid Diagnostics"
              title="What to Send When You Need Help"
              description="Sharing these four details lets our engineers diagnose the issue faster before scheduling a remote session or site visit."
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Which machine you have",
                "What is happening, and since when",
                "Photos or a short video of the problem",
                "Where the machine is installed",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-sm border border-graphite-200 bg-white px-4 py-3.5 text-sm font-medium text-navy-900"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-bronze-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm bg-navy-900 p-8 text-white">
              <div className="eyebrow text-bronze-400">Direct Service Desk</div>
              <h3 className="mt-2 font-display text-2xl font-bold">Need service for your machine?</h3>
              <p className="mt-2 text-sm text-graphite-300">
                Tell us which machine you have and what you need.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={`mailto:${COMPANY.email}?subject=Service%20Support%20Request`}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-bronze-500 px-5 text-sm font-semibold text-white hover:bg-bronze-600"
                >
                  <Mail className="h-4 w-4" />
                  {COMPANY.email}
                </a>
                <Link
                  href="/contact?product=Service+%2F+Spare+Parts"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-white/25 px-5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Open Service Form <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
