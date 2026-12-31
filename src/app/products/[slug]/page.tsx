
import type { Metadata } from "next";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import ProductDetailsClient from "./ProductDetailsClient";

const BASE_URL = "https://anilghoshbaghabarighee.com";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const [product] = await db
      .select({
        name: products.name,
        slug: products.slug,
        description: products.description,
        shortDescription: products.shortDescription,
        seoTitle: products.seoTitle,
        seoDescription: products.seoDescription,
      })
      .from(products)
      .where(
        and(
          eq(products.slug, slug),
          eq(products.isActive, true)
        )
      )
      .limit(1);

    if (!product) {
      return {
        title: "Product Not Found",
        robots: { index: false, follow: false },
      };
    }

    const title = product.seoTitle || product.name;

    const description =
      product.seoDescription ||
      product.shortDescription ||
      product.description ||
      `Buy ${product.name} from Anil Ghosh's Baghabari Special Ghee.`;

    const canonicalUrl = `${BASE_URL}/products/${product.slug}`;

    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true },
      },
      openGraph: {
        type: "website",
        url: canonicalUrl,
        siteName: "Anil Ghosh's Baghabari Special Ghee",
        title,
        description,
        locale: "bn_BD",
      },
      twitter: {
        card: "summary",
        title,
        description,
      },
    };
  } catch (error) {
    console.error("Product SEO metadata error:", error);

    return {
      title: "Anil Ghosh's Baghabari Special Ghee",
      robots: { index: false, follow: true },
    };
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  let product = null;

  try {
    const [result] = await db
      .select({
        name: products.name,
        slug: products.slug,
        description: products.description,
        shortDescription: products.shortDescription,
        price: products.price,
        discountPrice: products.discountPrice,
        stock: products.stock,
        image: products.image,
        images: products.images,
        isActive: products.isActive,
      })
      .from(products)
      .where(
        and(
          eq(products.slug, slug),
          eq(products.isActive, true)
        )
      )
      .limit(1);

    product = result || null;
  } catch (error) {
    console.error("Product structured data error:", error);
  }

  const productSchema = product
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description:
          product.shortDescription ||
          product.description ||
          product.name,
        image: [
          ...new Set(
            [product.image, ...(product.images || [])]
              .filter((img): img is string => Boolean(img))
              .map((img) =>
                img.startsWith("http")
                  ? img
                  : `${BASE_URL}${img.startsWith("/") ? "" : "/"}${img}`
              )
          ),
        ],
        sku: product.slug,
        url: `${BASE_URL}/products/${product.slug}`,
        brand: {
          "@type": "Brand",
          name: "Anil Ghosh's Baghabari Special Ghee",
        },
        offers: {
          "@type": "Offer",
          url: `${BASE_URL}/products/${product.slug}`,
          priceCurrency: "BDT",
          price: (
            Number(product.discountPrice || product.price)
          ).toFixed(2),
          availability:
            product.stock > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
        },
      }
    : null;

  return (
    <>
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productSchema).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
      )}

      <ProductDetailsClient />
    </>
  );
}
