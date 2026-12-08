import { pageLocale, pageHeading, type PageLanguage } from "@/lib/secondary-page";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductStoryPage } from "@/components/product/ProductStoryPage";
import { getProductBySlug, getProducts, products } from "@/data/products";
import { getRequestLocale } from "@/i18n/request";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getRequestLocale();
  const product = getProductBySlug(slug, locale);

  if (!product) {
    return {
      title: "Aqua Pharma",
    };
  }

  return {
    title: `${product.title} | Aqua Pharma`,
    description: product.description,
    // Not in the June 2026 architecture brief: kept out of search until a decision is made.
    robots: { index: false, follow: false },
  };
}

export default async function ProductPage({ params, searchParams }: ProductPageProps & PageLanguage) {
  const { slug } = await params;
  const locale = await pageLocale({searchParams});
  const product = getProductBySlug(slug, locale);

  if (!product) {
    notFound();
  }

  const relatedProducts = getProducts(locale).filter((entry) => entry.slug !== product.slug);

  return <ProductStoryPage product={{ ...product, title: await pageHeading("/products/" + slug, locale, product.title) }} relatedProducts={relatedProducts} />;
}
