import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Motion";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "Industries We Serve | Robomec Automation",
  description:
    "Industrial automation built around storage tanks, pressure vessels, LSAW pipes, valves, I/H beams, wind turbine towers and heavy fabrications.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries & Workpieces"
        title="Industries We Serve"
        description="Find your workpiece and industry sector to see the Robomec welding, cutting and handling systems engineered for it."
        breadcrumbs={[{ label: "Industries We Serve" }]}
        image="/images/lsaw-station.jpg"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-corp space-y-12">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.slug} delay={0.03}>
              <article
                id={ind.slug}
                className="scroll-mt-24 grid gap-8 overflow-hidden rounded-sm border border-graphite-200 bg-white lg:grid-cols-12"
              >
                <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img
                    src={ind.image}
                    alt={ind.title}
                    className="h-full min-h-[260px] w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
                  <div className="eyebrow text-bronze-600">
                    0{i + 1} · {ind.workpiece}
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                    {ind.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-graphite-600">
                    {ind.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {ind.applications.map((a) => (
                      <span
                        key={a}
                        className="rounded-sm border border-graphite-200 bg-graphite-50 px-3 py-1.5 text-xs font-medium text-navy-900"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7">
                    <Link
                      href={`/products/${ind.relatedProductSlug}`}
                      className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
                    >
                      Explore Matching Product Range <ArrowUpRight className="h-4 w-4" />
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
