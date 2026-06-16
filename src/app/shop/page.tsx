"use client";

import { useState, useMemo, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PRODUCTS, CATEGORIES, COLORS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { cn } from "@/lib/utils";

function ShopPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Constants
  const PRICE_MIN = 0;
  const PRICE_MAX = 200;

  // State
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All");
  const [selectedSort, setSelectedSort] = useState(searchParams.get("sort") || "featured");
  const [selectedColor, setSelectedColor] = useState(searchParams.get("color") || "All");
  const [priceMin, setPriceMin] = useState(Number(searchParams.get("priceMin")) || PRICE_MIN);
  const [priceMax, setPriceMax] = useState(Number(searchParams.get("priceMax")) || PRICE_MAX);

  // Refs for slider track
  const trackRef = useRef<HTMLDivElement>(null);

  // Sync URL params to state on initial load or popstate
  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "All");
    setSelectedSort(searchParams.get("sort") || "featured");
    setSelectedColor(searchParams.get("color") || "All");
    setPriceMin(Number(searchParams.get("priceMin")) || PRICE_MIN);
    setPriceMax(Number(searchParams.get("priceMax")) || PRICE_MAX);
  }, [searchParams]);

  // Slider drag handler
  const handleSliderDrag = useCallback((thumb: 'min' | 'max') => {
    return (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      const track = trackRef.current;
      if (!track) return;

      const move = (clientX: number) => {
        const rect = track.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const val = Math.round(PRICE_MIN + pct * (PRICE_MAX - PRICE_MIN));

        if (thumb === 'min') {
          const clamped = Math.min(val, priceMax - 5);
          setPriceMin(Math.max(PRICE_MIN, clamped));
        } else {
          const clamped = Math.max(val, priceMin + 5);
          setPriceMax(Math.min(PRICE_MAX, clamped));
        }
      };

      const onMouseMove = (ev: MouseEvent) => move(ev.clientX);
      const onTouchMove = (ev: TouchEvent) => move(ev.touches[0].clientX);
      const onEnd = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onEnd);
        document.removeEventListener('touchmove', onTouchMove);
        document.removeEventListener('touchend', onEnd);
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onEnd);
      document.addEventListener('touchmove', onTouchMove);
      document.addEventListener('touchend', onEnd);
    };
  }, [priceMin, priceMax]);

  // Update URL when filters change
  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "All" || value === "featured") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/shop?${params.toString()}`);
  };

  // Filtered Products
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (selectedCategory !== "All") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (selectedColor !== "All") {
      result = result.filter((p) => p.colors.includes(selectedColor));
    }

    // Price filter
    if (priceMin > PRICE_MIN || priceMax < PRICE_MAX) {
      result = result.filter((p) => p.price >= priceMin && p.price <= priceMax);
    }

    switch (selectedSort) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (a.badge === "New" ? -1 : b.badge === "New" ? 1 : 0));
        break;
      // "featured" does nothing to sort, just default order
    }

    return result;
  }, [selectedCategory, selectedSort, selectedColor, priceMin, priceMax]);

  return (
    <div className="bg-[var(--color-brand-light)] min-h-screen pb-24">
      {/* Header */}
      <div className="bg-[var(--color-brand-white)] py-12 md:py-16 mb-8 border-b border-[var(--color-brand-cream)]">
        <div style={{ width: '100%', maxWidth: '80rem', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1.5rem', paddingRight: '1.5rem', textAlign: 'center' }}>
          <h1 className="text-h1 text-[var(--color-brand-espresso)]" style={{ display: 'block', width: '100%', marginBottom: '1rem' }}>Shop All Collections</h1>
          <p className="text-body-lg text-[var(--color-brand-taupe)]" style={{ display: 'block', width: '100%', maxWidth: '36rem', marginLeft: 'auto', marginRight: 'auto' }}>
            Discover our full range of handcrafted totes, from everyday canvas essentials to premium leather statements.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex justify-between items-center bg-[var(--color-brand-white)] p-4 rounded-sm shadow-sm">
            <span className="text-body font-medium text-[var(--color-brand-espresso)]">
              {filteredProducts.length} Products
            </span>
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="flex items-center gap-2 text-[var(--color-brand-espresso)] font-medium border border-[var(--color-brand-espresso)] px-4 py-2 rounded-sm"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>

          {/* Sidebar Filters */}
          <aside className={cn(
            "fixed inset-0 z-50 bg-[var(--color-brand-white)] lg:bg-transparent lg:static lg:block lg:w-64 lg:flex-shrink-0 lg:z-0 transition-transform duration-300 ease-in-out",
            isMobileFiltersOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
          )}>
            <div className="h-full overflow-y-auto lg:overflow-visible p-6 lg:p-0 flex flex-col">

              <div className="flex justify-between items-center lg:hidden mb-8">
                <h2 className="text-h3 text-[var(--color-brand-espresso)]">Filters</h2>
                <button onClick={() => setIsMobileFiltersOpen(false)} aria-label="Close filters">
                  <X className="w-6 h-6 text-[var(--color-brand-espresso)]" />
                </button>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="text-body font-semibold text-[var(--color-brand-espresso)] mb-4 uppercase tracking-wider text-sm border-b border-[var(--color-brand-taupe)]/20 pb-2">
                  Category
                </h3>
                <div className="flex flex-col gap-3">
                  {CATEGORIES.map((cat) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <div className={cn(
                        "w-4 h-4 border rounded-sm flex items-center justify-center transition-colors",
                        selectedCategory.toLowerCase() === cat.toLowerCase()
                          ? "bg-[var(--color-brand-espresso)] border-[var(--color-brand-espresso)]"
                          : "border-[var(--color-brand-taupe)] group-hover:border-[var(--color-brand-espresso)]"
                      )}>
                        {selectedCategory.toLowerCase() === cat.toLowerCase() && (
                          <div className="w-2 h-2 bg-[var(--color-brand-cream)] rounded-[1px]" />
                        )}
                      </div>
                      <span className={cn(
                        "text-body transition-colors",
                        selectedCategory.toLowerCase() === cat.toLowerCase()
                          ? "text-[var(--color-brand-espresso)] font-medium"
                          : "text-[var(--color-brand-taupe)] group-hover:text-[var(--color-brand-espresso)]"
                      )}>
                        {cat}
                      </span>
                      {/* Hidden radio for accessibility */}
                      <input
                        type="radio"
                        name="category"
                        className="sr-only"
                        checked={selectedCategory.toLowerCase() === cat.toLowerCase()}
                        onChange={() => {
                          setSelectedCategory(cat);
                          updateParams("category", cat.toLowerCase());
                        }}
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="mb-8">
                <h3 className="text-body font-semibold text-[var(--color-brand-espresso)] mb-4 uppercase tracking-wider text-sm border-b border-[var(--color-brand-taupe)]/20 pb-2">
                  Color
                </h3>
                <div className="flex flex-wrap gap-3">
                  {["All", ...COLORS].map((color) => {
                    const colorMap: Record<string, string> = {
                      Espresso: "#3C2415",
                      Cream: "#DDD9CE",
                      Black: "#1A120B",
                      Tan: "#D2B48C",
                      Olive: "#556B2F",
                      All: "conic-gradient(from 90deg, #3C2415, #DDD9CE, #1A120B, #D2B48C, #556B2F)",
                    };

                    return (
                      <button
                        key={color}
                        title={color}
                        onClick={() => {
                          setSelectedColor(color);
                          updateParams("color", color);
                        }}
                        className={cn(
                          "w-8 h-8 rounded-full border-2 transition-all",
                          selectedColor === color
                            ? "border-[var(--color-brand-espresso)] scale-110 shadow-sm"
                            : "border-transparent hover:scale-105 shadow-sm"
                        )}
                        style={{
                          background: colorMap[color] || "#ccc",
                          ...(color === "All" && selectedColor !== "All" && { opacity: 0.5 })
                        }}
                        aria-label={`Filter by ${color}`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="text-body font-semibold text-[var(--color-brand-espresso)] mb-4 uppercase tracking-wider text-sm border-b border-[var(--color-brand-taupe)]/20 pb-2">
                  Price Range
                </h3>
                <div className="px-1">
                  {/* Dual range slider */}
                  <div
                    ref={trackRef}
                    className="relative w-full h-2 bg-[var(--color-brand-cream)] rounded-full cursor-pointer"
                    style={{ touchAction: 'none' }}
                  >
                    {/* Active range highlight */}
                    <div
                      className="absolute h-full bg-[var(--color-brand-espresso)] rounded-full"
                      style={{
                        left: `${((priceMin - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100}%`,
                        right: `${100 - ((priceMax - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100}%`,
                      }}
                    />
                    {/* Min thumb */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-[var(--color-brand-espresso)] rounded-full cursor-grab active:cursor-grabbing shadow-md hover:scale-110 transition-transform z-10"
                      style={{ left: `calc(${((priceMin - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100}% - 10px)` }}
                      onMouseDown={handleSliderDrag('min')}
                      onTouchStart={handleSliderDrag('min')}
                      role="slider"
                      aria-label="Minimum price"
                      aria-valuemin={PRICE_MIN}
                      aria-valuemax={PRICE_MAX}
                      aria-valuenow={priceMin}
                    />
                    {/* Max thumb */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-[var(--color-brand-espresso)] rounded-full cursor-grab active:cursor-grabbing shadow-md hover:scale-110 transition-transform z-10"
                      style={{ left: `calc(${((priceMax - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100}% - 10px)` }}
                      onMouseDown={handleSliderDrag('max')}
                      onTouchStart={handleSliderDrag('max')}
                      role="slider"
                      aria-label="Maximum price"
                      aria-valuemin={PRICE_MIN}
                      aria-valuemax={PRICE_MAX}
                      aria-valuenow={priceMax}
                    />
                  </div>
                  {/* Price labels */}
                  <div className="flex justify-between mt-4" style={{ width: '100%' }}>
                    <span className="text-sm font-medium text-[var(--color-brand-espresso)] bg-[var(--color-brand-cream)] px-3 py-1 rounded-full">
                      ₹{priceMin}
                    </span>
                    <span className="text-sm font-medium text-[var(--color-brand-espresso)] bg-[var(--color-brand-cream)] px-3 py-1 rounded-full">
                      ₹{priceMax}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sort */}
              <div className="mb-8">
                <h3 className="text-body font-semibold text-[var(--color-brand-espresso)] mb-4 uppercase tracking-wider text-sm border-b border-[var(--color-brand-taupe)]/20 pb-2">
                  Sort By
                </h3>
                <select
                  className="w-full border border-[var(--color-brand-taupe)]/50 rounded-sm p-3 text-body text-[var(--color-brand-espresso)] bg-transparent focus:outline-none focus:border-[var(--color-brand-espresso)]"
                  value={selectedSort}
                  onChange={(e) => {
                    setSelectedSort(e.target.value);
                    updateParams("sort", e.target.value);
                  }}
                  aria-label="Sort products"
                >
                  <option value="featured">Featured</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="newest">Newest Arrivals</option>
                </select>
              </div>

              {/* Mobile View Results Button */}
              <button
                className="lg:hidden mt-auto bg-[var(--color-brand-espresso)] text-[var(--color-brand-cream)] py-4 rounded-sm font-medium"
                onClick={() => setIsMobileFiltersOpen(false)}
              >
                View {filteredProducts.length} Results
              </button>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="hidden lg:flex justify-between items-center mb-6">
              <span className="text-body font-medium text-[var(--color-brand-taupe)]">
                Showing {filteredProducts.length} Products
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center bg-[var(--color-brand-white)] rounded-lg" style={{ width: '100%' }}>
                <Search className="w-12 h-12 text-[var(--color-brand-taupe)]/50 mb-4" />
                <h3 className="text-h3 text-[var(--color-brand-espresso)]" style={{ display: 'block', width: '100%', marginBottom: '0.5rem' }}>No products found</h3>
                <p className="text-body text-[var(--color-brand-taupe)]" style={{ display: 'block', width: '100%', maxWidth: '28rem', marginLeft: 'auto', marginRight: 'auto' }}>
                  We couldn&apos;t find any products matching your current filters. Try selecting a different category or color.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedColor("All");
                    setSelectedSort("featured");
                    router.push("/shop");
                  }}
                  className="mt-6 border border-[var(--color-brand-espresso)] text-[var(--color-brand-espresso)] px-6 py-2 rounded-sm hover:bg-[var(--color-brand-espresso)] hover:text-[var(--color-brand-cream)] transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-brand-light)]">
        <div className="w-10 h-10 border-4 border-[var(--color-brand-taupe)] border-t-[var(--color-brand-espresso)] rounded-full animate-spin"></div>
      </div>
    }>
      <ShopPageContent />
    </Suspense>
  );
}
