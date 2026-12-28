import { COMPANY } from "@/data/site";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Imprint | Robomec Automation",
  description: "Company details of Robomec Automation Private Limited.",
};

export default function ImprintPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Imprint"
        description="Company details of the publisher of this website."
        breadcrumbs={[{ label: "Imprint" }]}
      />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-corp max-w-3xl space-y-8 text-[15px] leading-relaxed text-graphite-700">
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">Company</h2>
            <p className="mt-2">{COMPANY.legalName}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">Address</h2>
            <p className="mt-2">
              {COMPANY.legalName}
              <br />
              {COMPANY.hq.addressLine1}
              <br />
              {COMPANY.hq.addressLine2}
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">Contact</h2>
            <p className="mt-2">
              Email:{" "}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-navy-700 underline">
                {COMPANY.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
