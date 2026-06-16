import Hero from "@/components/Hero";
import FeaturedCategories from "@/components/FeaturedCategories";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <>
      <Hero />
      <FeaturedCategories />
      
      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-[var(--color-brand-light)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="flex justify-between items-end mb-12 border-b border-[var(--color-brand-taupe)]/20 pb-4">
            <div className="w-full">
              <h2 className="w-full text-h2 text-[var(--color-brand-espresso)] mb-2">
                New Arrivals
              </h2>
              <p className="w-full text-body text-[var(--color-brand-taupe)]">
                The latest additions to our collection.
              </p>
            </div>
            <a href="/shop" className="hidden sm:inline-block text-[var(--color-brand-espresso)] hover:underline font-medium">
              Shop All
            </a>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-12 text-center sm:hidden">
            <a href="/shop" className="inline-block border border-[var(--color-brand-espresso)] text-[var(--color-brand-espresso)] px-8 py-3 rounded-sm hover:bg-[var(--color-brand-espresso)] hover:text-[var(--color-brand-cream)] transition-colors">
              Shop All
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
