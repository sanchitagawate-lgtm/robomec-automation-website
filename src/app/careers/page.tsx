import { PageHero } from "@/components/PageHero";
import { CareersClient } from "@/components/CareersClient";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "Careers | Robomec Automation",
  description:
    "Explore career opportunities, representative role profiles, job descriptions and online applications at Robomec Automation in Chakan, Pune, India.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build the Machines That Build Industry"
        description="Join engineers, robot programmers, welding specialists and fabricators building turnkey automation systems in Pune for customers worldwide."
        breadcrumbs={[{ label: "Careers" }]}
        image="/images/robot-linear-track.jpg"
      />
      <CareersClient />
      <CtaBand
        title="Looking to partner or discuss a project instead?"
        description="Send us your part drawings, materials and volumes and our engineering team will prepare a tailored proposal."
      />
    </>
  );
}
