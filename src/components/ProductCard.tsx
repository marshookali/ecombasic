"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product detail
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      color: product.colors[0], // Default to first color
      image: product.image,
      quantity: 1,
    });
  };

  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      {/* Image Container */}
      <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[var(--color-brand-light)] mb-4">
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10 bg-[var(--color-brand-espresso)] text-[var(--color-brand-cream)] px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm">
            {product.badge}
          </div>
        )}

        {/* Default Image */}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-opacity duration-500 ease-in-out group-hover:opacity-0"
        />

        {/* Alternate Hover Image */}
        {product.thumbnails[1] && (
          <Image
            src={product.thumbnails[1]}
            alt={`${product.name} alternate view`}
            fill
            className="object-cover absolute inset-0 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
          />
        )}

        {/* Quick Add Button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 bg-[var(--color-brand-white)] text-[var(--color-brand-espresso)] p-3 rounded-full shadow-md transform translate-y-12 opacity-0 transition-all duration-300 ease-premium group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[var(--color-brand-espresso)] hover:text-[var(--color-brand-cream)] z-20"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag className="w-5 h-5" />
        </button>
      </div>

      {/* Product Details */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-playfair text-lg text-[var(--color-brand-espresso)] font-semibold leading-tight group-hover:text-[var(--color-brand-taupe)] transition-colors">
            {product.name}
          </h3>
          <span className="text-body font-semibold text-[var(--color-brand-espresso)]">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="text-caption text-[var(--color-brand-taupe)] uppercase">
          {product.category}
        </p>
      </div>
    </Link>
  );
}
