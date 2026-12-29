import { PageHero } from "@/components/PageHero";
import { CareersClient } from "@/components/CareersClient";

export const metadata = {
  title: "Careers | Robomec Automation",
  description:
    "Build your future with Robomec Automation. Explore career opportunities, open positions, job descriptions and apply online.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers · Chakan, Pune"
        title="Build Your Future with Robomec"
        description="We invite talented, passionate and skilled engineers, robot programmers, welding specialists and fabricators to grow with us and build turnkey automation systems used worldwide."
        breadcrumbs={[{ label: "Careers" }]}
        image="/images/robot-linear-track.jpg"
      />
      <CareersClient />
    </>
  );
}
