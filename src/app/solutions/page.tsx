import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { COMPANY, PROCESS_STEPS, PRODUCT_RANGES } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal, SectionHeader } from "@/components/Motion";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "Turnkey Automation Solutions | Robomec Automation",
  description:
    "Single-source turnkey welding, cutting and handling solutions from initial drawing and prototyping to manufacturing and commissioning.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Turnkey Solutions"
        title="From Your Drawing to a Running Machine"
        description="One supplier handles engineering, prototyping, manufacturing, installation and commissioning — eliminating coordination gaps between vendors."
        breadcrumbs={[{ label: "Solutions" }]}
        image="/images/lsaw-opposite.jpg"
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-corp">
          <SectionHeader
            eyebrow="4-Phase Execution"
            title="Integrated Engineering & Build Workflow"
            description="Every turnkey system is engineered directly around your part geometry, material grades, weld standards and shift volumes."
          />

          <div className="mt-14 space-y-6">
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.05}>
                <div className="grid gap-6 rounded-sm border border-graphite-200 bg-graphite-50 p-7 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-2">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-sm bg-navy-900 font-mono text-base font-semibold text-white">
                      {s.step}
                    </div>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-2xl font-bold text-navy-900">{s.title}</h3>
                  </div>
                  <div className="sm:col-span-6">
                    <p className="text-sm leading-relaxed text-graphite-600 sm:text-[15px]">
                      {s.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-graphite-200 bg-graphite-50 py-20 sm:py-24">
        <div className="container-corp grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Special-Purpose Machines"
              title="Tailored Beyond Standard Product Lines"
              description="Not every workpiece fits an off-the-shelf cell. Bring us your challenging weld, cut or handling task and our engineers will propose a dedicated machine concept."
            />
            <ul className="mt-6 space-y-3 text-sm text-graphite-700">
              {[
                "Multi-station robotic welding cells with synchronized servo positioners",
                "Offline pipe and heavy-plate submerged arc stations",
                "Integrated material handling, transfer cars and conveyors",
                "Exclusively CE-certified components across every build",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bronze-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-sm border border-graphite-200 bg-white p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" />
                <p className="text-xs leading-relaxed text-graphite-600">{COMPANY.ceStatement}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {PRODUCT_RANGES.slice(0, 4).map((r) => (
              <Link
                key={r.slug}
                href={`/products/${r.slug}`}
                className="group overflow-hidden rounded-sm border border-graphite-200 bg-white transition-all hover:border-navy-700"
              >
                <div className="aspect-[16/10] overflow-hidden bg-graphite-100">
                  <img
                    src={r.heroImage}
                    alt={r.heroAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="font-display text-sm font-bold text-navy-900">
                    {r.shortTitle}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-graphite-400 group-hover:text-navy-700" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
