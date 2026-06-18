import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Everyday Essentials",
    count: "12 Items",
    image: "/images/cat_everyday.png",
    href: "/shop?category=canvas"
  },
  {
    title: "Work & Office",
    count: "8 Items",
    image: "/images/cat_work.png",
    href: "/shop?category=leather"
  },
  {
    title: "Travel & Adventure",
    count: "15 Items",
    image: "/images/cat_travel.png",
    href: "/shop?category=waxed-cotton"
  },
  {
    title: "Minimalist Collection",
    count: "6 Items",
    image: "/images/cat_nylon.png",
    href: "/shop?category=nylon"
  }
];

export default function FeaturedCategories() {
  return (
    <section className="py-16 md:py-24 bg-[var(--color-brand-white)]">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-12">
        <div className="text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[var(--color-brand-espresso)] mb-3">
            Shop by Category
          </h2>
          <p className="font-inter text-lg text-[var(--color-brand-taupe)]">
            Curated collections for every lifestyle
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((category) => (
            <Link 
              key={category.title} 
              href={category.href}
              className="group block relative rounded-lg overflow-hidden aspect-[4/5]"
            >
              <Image
                src={category.image}
                alt={category.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transform transition-transform duration-500 ease-premium group-hover:scale-105"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-espresso)]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />
              
              {/* Text Content */}
              <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300 ease-premium group-hover:-translate-y-2">
                <h3 className="font-playfair text-2xl text-[var(--color-brand-white)] mb-1">
                  {category.title}
                </h3>
                <p className="text-caption text-[var(--color-brand-cream)]/80">
                  {category.count}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
