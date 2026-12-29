import { PageHero } from "@/components/PageHero";
import { AboutClient } from "@/components/AboutClient";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "About Us | Robomec Automation",
  description:
    "Company overview, history, mission and vision, leadership and team, infrastructure, CE quality standards and global presence of Robomec Automation Private Limited.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Robomec Automation"
        title="Single-Source Industrial Automation Built in Pune"
        description="Founded in 2021 in Pune, India, Robomec Automation designs, manufactures and commissions turnkey welding, cutting and handling systems for fabricators worldwide."
        breadcrumbs={[{ label: "About Us" }]}
        image="/images/steel_bar_heated.jpg"
      />
      <AboutClient />
      <CtaBand />
    </>
  );
}
