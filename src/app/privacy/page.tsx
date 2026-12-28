import { COMPANY } from "@/data/site";
import { PageHero } from "@/components/PageHero";

export const metadata = {
  title: "Privacy Policy | Robomec Automation",
  description: "Privacy notice for Robomec Automation Private Limited.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Robomec Automation handles enquiry and technical data."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-corp max-w-3xl space-y-8 text-[15px] leading-relaxed text-graphite-700">
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">Who is Responsible</h2>
            <p className="mt-2">
              {COMPANY.legalName}, {COMPANY.hq.addressLine1}, {COMPANY.hq.addressLine2}. Email:{" "}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-navy-700 underline">
                {COMPANY.email}
              </a>
              .
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">Visiting This Website</h2>
            <p className="mt-2">
              Standard web hosting servers process basic technical request logs (such as IP address
              and browser details) solely to deliver pages securely and reliably.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">Enquiry Form</h2>
            <p className="mt-2">
              Details submitted through the contact form (name, company, email, phone and project
              requirements) are used exclusively to respond to your enquiry and prepare a technical
              proposal. You may also write directly to {COMPANY.email}.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">Videos</h2>
            <p className="mt-2">
              Videos are hosted on YouTube and loaded via privacy-enhanced mode
              (youtube-nocookie.com) only when you explicitly click play.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-900">Your Rights</h2>
            <p className="mt-2">
              You can request access to, correction of or deletion of your personal data at any time
              by writing to{" "}
              <a href={`mailto:${COMPANY.email}`} className="font-semibold text-navy-700 underline">
                {COMPANY.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
