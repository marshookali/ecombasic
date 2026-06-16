import { notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/data";
import ProductDetailClient from "@/components/ProductDetailClient";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

// Generate static params for all products
export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

// Dynamic metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.name} | Classic Tote`,
    description: product.description,
    openGraph: {
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-[var(--color-brand-white)] min-h-screen py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <ProductDetailClient product={product} />
        
        {/* Trust Badges */}
        <div className="mt-20 pt-10 border-t border-[var(--color-brand-light)] grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[var(--color-brand-light)] flex items-center justify-center">
              <span className="text-[var(--color-brand-espresso)] text-xl">🚚</span>
            </div>
            <h4 className="text-body font-semibold text-[var(--color-brand-espresso)]">Free Shipping</h4>
            <p className="text-caption text-[var(--color-brand-taupe)]">On all domestic orders</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[var(--color-brand-light)] flex items-center justify-center">
              <span className="text-[var(--color-brand-espresso)] text-xl">✨</span>
            </div>
            <h4 className="text-body font-semibold text-[var(--color-brand-espresso)]">Handcrafted</h4>
            <p className="text-caption text-[var(--color-brand-taupe)]">Made with premium materials</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[var(--color-brand-light)] flex items-center justify-center">
              <span className="text-[var(--color-brand-espresso)] text-xl">↩️</span>
            </div>
            <h4 className="text-body font-semibold text-[var(--color-brand-espresso)]">30-Day Returns</h4>
            <p className="text-caption text-[var(--color-brand-taupe)]">Hassle-free return policy</p>
          </div>
        </div>
      </div>
    </div>
  );
}
