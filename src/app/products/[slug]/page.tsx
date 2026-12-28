import { notFound } from "next/navigation";
import { PRODUCT_RANGES } from "@/data/site";
import { PageHero } from "@/components/PageHero";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return PRODUCT_RANGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCT_RANGES.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.title} | Robomec Automation`,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCT_RANGES.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${product.code} · ${product.category}`}
        title={product.title}
        description={product.tagline}
        breadcrumbs={[
          { label: "Products", href: "/products" },
          { label: product.title },
        ]}
        image={product.heroImage}
      />
      <ProductDetailClient product={product} />
      <CtaBand
        title={`Request a quote for ${product.title}`}
        productContext={product.title}
      />
    </>
  );
}
