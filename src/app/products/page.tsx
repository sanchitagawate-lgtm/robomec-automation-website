import { PageHero } from "@/components/PageHero";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";
import { CtaBand } from "@/components/CtaBand";

export const metadata = {
  title: "Product Ranges | Robomec Automation",
  description:
    "Explore Robomec Automation's seven turnkey ranges: robotic welding, SAW/MIG/TIG automation, I/H beam welding, SAW offline/LSAW pipe welding, wind tower door fabrication, thermal cutting and material handling.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Portfolio"
        title="Product Ranges"
        description="Welding, cutting and material handling machines, all designed, fabricated and commissioned by Robomec Automation in Pune, India."
        breadcrumbs={[{ label: "Products" }]}
        image="/images/robot-station-two-tone.jpg"
      />
      <ProductsCatalogClient />
      <CtaBand />
    </>
  );
}
