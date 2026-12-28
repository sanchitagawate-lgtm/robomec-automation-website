import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY, NEWS_UPDATES } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Motion";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "News & Updates | Robomec Automation",
  description:
    "Company updates, CE-marking milestones and editable announcement slots for Robomec Automation.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Updates"
        title="Announcements & Engineering Updates"
        description="Verified company milestones plus clearly labeled editable slots for upcoming exhibitions, installations and press releases."
        breadcrumbs={[{ label: "News & Updates" }]}
        image="/images/wind-tower-detail.jpg"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-corp">
          <div className="grid gap-8 md:grid-cols-3">
            {NEWS_UPDATES.map((post, i) => (
              <Reveal key={post.id} delay={i * 0.05}>
                <article
                  className={`flex h-full flex-col overflow-hidden rounded-sm border bg-white ${
                    post.isEditable ? "border-dashed border-graphite-300" : "border-graphite-200"
                  }`}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-graphite-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                      <span className="text-bronze-600">{post.category}</span>
                      <span className="text-graphite-400">{post.date}</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold leading-snug text-navy-900">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-graphite-600">
                      {post.excerpt}
                    </p>
                    <Link
                      href={post.href}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-bronze-600"
                    >
                      Read more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 rounded-sm border border-graphite-200 bg-graphite-50 p-6 text-sm text-graphite-600">
            <strong className="font-semibold text-navy-900">Press & Media Enquiries:</strong>{" "}
            Contact Robomec Automation at{" "}
            <a href={`mailto:${COMPANY.email}`} className="font-semibold text-navy-700 underline">
              {COMPANY.email}
            </a>
            .
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
