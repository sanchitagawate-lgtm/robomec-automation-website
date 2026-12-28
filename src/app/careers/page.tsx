import { Mail } from "lucide-react";
import { COMPANY } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/Motion";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "Careers | Robomec Automation",
  description:
    "Build the machines that build industry. Join engineers, programmers and fabricators at Robomec Automation in Pune, India.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build the Machines That Build Industry"
        description="From robotic welding cells in Pune to commissioning projects in Europe, the Middle East and South America, our engineers design, build and install automation systems used around the world."
        breadcrumbs={[{ label: "Careers" }]}
        image="/images/robot-linear-track.jpg"
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-corp grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Open Roles"
              title="Current Openings"
              description="We have no advertised openings at the moment."
            />
            <div className="mt-8 rounded-sm border border-dashed border-graphite-300 bg-graphite-50 p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-graphite-500">
                [Editable Job Board Placeholder]
              </p>
              <p className="mt-2 text-sm leading-relaxed text-graphite-600">
                Add active roles in mechanical design, robot programming, PLC/controls engineering,
                welding process engineering or assembly right here as positions open.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm bg-navy-900 p-8 text-white">
              <div className="eyebrow text-bronze-400">Open Application</div>
              <h2 className="mt-2 font-display text-2xl font-bold">Send us your resume</h2>
              <p className="mt-3 text-sm leading-relaxed text-graphite-200">
                We are always interested in talented engineers, programmers and fabricators. Send
                us your resume and tell us what you would like to build.
              </p>
              <a
                href={`mailto:${COMPANY.email}?subject=Career%20Application%20%E2%80%94%20Robomec%20Automation`}
                className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-bronze-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-bronze-600"
              >
                <Mail className="h-4 w-4" />
                Email your resume
              </a>
              <p className="mt-3 text-center font-mono text-xs text-graphite-300">
                {COMPANY.email}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
