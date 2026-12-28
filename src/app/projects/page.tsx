import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { COMPANY, PROJECTS_SHOWCASE } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Motion";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "Projects & Case Studies | Robomec Automation",
  description:
    "Over 500 projects executed and 1,000+ installations worldwide across robotic welding, pipe welding, wind towers, thermal cutting and material handling.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects & Case Studies"
        title="Built & Commissioned Around Real Workpieces"
        description="With 500+ projects executed and 1,000+ installations worldwide, explore representative machines engineered by Robomec Automation. Client names are marked as editable placeholders where confidential."
        breadcrumbs={[{ label: "Projects" }]}
        image="/images/rotator-shell-side.jpg"
      />

      {/* Verified Numbers Strip */}
      <section className="border-b border-graphite-200 bg-graphite-50">
        <div className="container-corp grid grid-cols-2 divide-y divide-graphite-200 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {COMPANY.stats.map((s) => (
            <div key={s.label} className="px-4 py-8 text-center lg:px-6">
              <div className="font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-bronze-600">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-corp grid gap-8 md:grid-cols-2">
          {PROJECTS_SHOWCASE.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.04}>
              <article
                id={p.id}
                className="flex h-full scroll-mt-24 flex-col overflow-hidden rounded-sm border border-graphite-200 bg-white shadow-subtle"
              >
                <div className="aspect-[16/10] overflow-hidden bg-graphite-100">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="eyebrow text-bronze-600">{p.tag}</div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-navy-900">{p.title}</h2>
                  <p className="mt-1 font-mono text-[11px] text-graphite-400">{p.location}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-graphite-600">{p.scope}</p>
                  <ul className="mt-5 space-y-2 border-t border-graphite-100 pt-4 text-xs text-graphite-700">
                    {p.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-bronze-600" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <Link
                      href={`/products/${p.productSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-bronze-600"
                    >
                      Related product range <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
