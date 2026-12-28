import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck } from "lucide-react";
import { COMPANY, CORE_VALUES, PROCESS_STEPS } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal, SectionHeader } from "@/components/Motion";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "About Us | Robomec Automation",
  description:
    "Founded in 2021 in Pune, India, Robomec Automation designs, manufactures and commissions turnkey welding, cutting and material handling systems worldwide.",
};

const AT_A_GLANCE = [
  { label: "Legal Name", value: COMPANY.legalName },
  { label: "Founded", value: "2021" },
  { label: "Headquarters & Factory", value: "Chakan, Pune, Maharashtra, India" },
  { label: "Other Offices", value: "Germany (European Office), Tbilisi, Georgia (Regional Office)" },
  { label: "Projects Executed", value: "500+" },
  { label: "Installations Worldwide", value: "1,000+" },
  { label: "Team", value: "About 35 people" },
  { label: "Markets Served", value: "Europe, the Middle East, South America, and Asia" },
  {
    label: "What We Do",
    value:
      "Design, prototyping, manufacturing, installation, commissioning, operator training and after-sales support",
  },
  {
    label: "CE Marking",
    value: COMPANY.ceStatement,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Robomec Automation"
        title="Single-Source Industrial Automation Built in Pune"
        description="We design, build and install turnkey welding, cutting and handling machines. Founded in 2021 in Pune, India, for fabricators worldwide."
        breadcrumbs={[{ label: "About Us" }]}
        image="/images/steel_bar_heated.jpg"
      />

      {/* Who We Are */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-corp grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Who We Are"
              title="Engineered, Built and Commissioned by One Team"
            />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-graphite-600">
              <p>
                Robomec Automation Private Limited (RAPL) is an industrial automation manufacturer.
                It designs, prototypes, manufactures, installs and commissions turnkey systems for
                robotic welding, SAW/MIG/TIG welding automation, I/H beam and pipe welding, wind
                tower door fabrication, thermal cutting and material handling.
              </p>
              <p>
                The company was founded in 2021 in Pune, Maharashtra, India — one of the country’s
                leading manufacturing and engineering hubs.
              </p>
              <p>
                We are a single-source partner: every system we deliver is engineered and built by
                our own team of about 35 specialists. With <strong>500+ projects executed</strong>{" "}
                and <strong>1,000+ installations worldwide</strong>, our machines run in fabrication
                shops across Europe, the Middle East, South America and Asia, supported from our
                offices in Pune, Germany and Tbilisi, Georgia.
              </p>
            </div>

            <div className="mt-8 rounded-sm border border-graphite-200 bg-graphite-50 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" />
                <div>
                  <h3 className="font-display text-sm font-bold text-navy-900">
                    CE Marking & Component Compliance
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-graphite-600">
                    {COMPANY.ceStatement}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* At a Glance Table */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-graphite-200 bg-white shadow-subtle">
              <div className="bg-navy-900 px-6 py-4 text-white">
                <div className="eyebrow text-bronze-400">Fact Sheet</div>
                <h3 className="mt-1 font-display text-xl font-bold">Robomec at a Glance</h3>
              </div>
              <dl className="divide-y divide-graphite-100">
                {AT_A_GLANCE.map((row) => (
                  <div key={row.label} className="grid grid-cols-1 gap-1 px-6 py-3.5 sm:grid-cols-12 sm:gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-graphite-500 sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="text-sm text-navy-900 sm:col-span-8">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Concept to Commissioning */}
      <section className="border-y border-graphite-200 bg-graphite-50 py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow="How We Deliver"
            title="From Concept to Commissioning"
            description="Every machine passes through four disciplined engineering phases inside our own team."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.06}>
                <div className="h-full rounded-sm border border-graphite-200 bg-white p-6">
                  <div className="font-mono text-xs font-semibold text-bronze-600">{s.step} /</div>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy-900">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-graphite-500">
                    {s.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work / Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader eyebrow="Core Values" title="How We Work" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-sm border border-graphite-200 p-6">
                  <div className="font-display text-3xl font-extrabold text-bronze-500">{v.letter}</div>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-500">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="border-t border-graphite-200 bg-graphite-50 py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow="Where We Are"
            title="Global Offices & Manufacturing Hub"
            description="Headquarters and manufacturing in Pune, a European office in Germany and a regional office in Tbilisi, Georgia."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {COMPANY.offices.map((office) => (
              <div
                key={office.city}
                className="flex flex-col rounded-sm border border-graphite-200 bg-white p-7"
              >
                <MapPin className="h-5 w-5 text-bronze-500" />
                <div className="eyebrow mt-4 text-bronze-600">{office.role}</div>
                <h3 className="mt-1 font-display text-2xl font-bold text-navy-900">{office.city}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite-600">
                  {office.address}
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-bronze-600"
                >
                  Contact this office <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
