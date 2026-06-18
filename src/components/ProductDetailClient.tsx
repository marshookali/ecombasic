"use client";

import { useState } from "react";
import Image from "next/image";
import { PRODUCTS, type Product } from "@/lib/data";
import { formatPrice, generateProductInquiryLink, cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store";
import { Minus, Plus, Check, ChevronDown, ChevronUp, Loader2 } from "lucide-react";

export default function ProductDetailClient({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Accordion state
  const [openSection, setOpenSection] = useState<string | null>("material");

  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    setIsAdding(true);
    
    // Simulate network delay for premium feel
    setTimeout(() => {
      addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        color: selectedColor,
        image: activeImage,
        quantity,
      });
      
      setIsAdding(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        setIsSuccess(false);
      }, 2000);
    }, 600);
  };

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const colorMap: Record<string, string> = {
    Espresso: "#3C2415",
    Cream: "#DDD9CE",
    Black: "#1A120B",
    Tan: "#D2B48C",
    Olive: "#556B2F",
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
      
      {/* Left: Image Gallery */}
      <div className="w-full lg:w-[60%] flex flex-col gap-4">
        <div className="relative aspect-[4/5] w-full rounded-lg overflow-hidden bg-[var(--color-brand-light)]">
          <Image
            src={activeImage}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
        </div>
        
        {/* Thumbnails */}
        {product.thumbnails && product.thumbnails.length > 0 && (
          <div className="grid grid-cols-4 gap-4">
            {product.thumbnails.map((thumb, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(thumb)}
                className={cn(
                  "relative aspect-square w-full rounded-md overflow-hidden bg-[var(--color-brand-light)] border-2 transition-all",
                  activeImage === thumb 
                    ? "border-[var(--color-brand-espresso)] opacity-100" 
                    : "border-transparent opacity-70 hover:opacity-100"
                )}
                aria-label={`View thumbnail ${index + 1}`}
              >
                <Image src={thumb} alt="" fill sizes="(max-width: 1024px) 25vw, 15vw" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Product Info */}
      <div className="w-full lg:w-[40%] flex flex-col pt-4 lg:pt-10">
        
        {/* Breadcrumb */}
        <div className="text-caption text-[var(--color-brand-taupe)] mb-6 flex items-center gap-2">
          <a href="/" className="hover:text-[var(--color-brand-espresso)]">Home</a>
          <span>/</span>
          <a href="/shop" className="hover:text-[var(--color-brand-espresso)]">Shop</a>
          <span>/</span>
          <a href={`/shop?category=${product.category.toLowerCase()}`} className="hover:text-[var(--color-brand-espresso)]">{product.category}</a>
          <span>/</span>
          <span className="text-[var(--color-brand-espresso)] truncate">{product.name}</span>
        </div>

        <h1 className="text-h2 text-[var(--color-brand-espresso)] mb-4">{product.name}</h1>
        <p className="font-inter text-[28px] leading-[36px] font-bold text-[var(--color-brand-espresso)] mb-6">
          {formatPrice(product.price)}
        </p>
        
        <p className="text-body text-[var(--color-brand-taupe)] mb-8">
          {product.description}
        </p>

        {/* Color Selector */}
        {product.colors && product.colors.length > 0 && (
          <div className="mb-8">
            <h3 className="text-caption text-[var(--color-brand-espresso)] mb-3">Color: <span className="text-[var(--color-brand-taupe)] normal-case">{selectedColor}</span></h3>
            <div className="flex flex-wrap gap-4">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "w-10 h-10 rounded-full border-[3px] transition-all",
                    selectedColor === color 
                      ? "border-[var(--color-brand-espresso)] scale-110" 
                      : "border-transparent hover:scale-105"
                  )}
                  style={{ background: colorMap[color] || "#ccc" }}
                  aria-label={`Select color ${color}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Quantity */}
          <div className="flex items-center justify-between border border-[var(--color-brand-taupe)] rounded-sm h-[56px] px-4 sm:w-32">
            <button 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="text-[var(--color-brand-espresso)] hover:text-[var(--color-brand-taupe)]"
              disabled={quantity <= 1}
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="text-body-lg font-medium text-[var(--color-brand-espresso)] w-8 text-center">
              {quantity}
            </span>
            <button 
              onClick={() => setQuantity(quantity + 1)}
              className="text-[var(--color-brand-espresso)] hover:text-[var(--color-brand-taupe)]"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={isAdding || isSuccess}
            className={cn(
              "flex-1 h-[56px] rounded-sm flex items-center justify-center font-medium transition-all duration-300",
              isSuccess 
                ? "bg-green-600 text-white" 
                : "bg-[var(--color-brand-espresso)] text-[var(--color-brand-cream)] hover:bg-[#2A1810] hover:-translate-y-[1px] shadow-sm hover:shadow-md"
            )}
          >
            {isAdding ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : isSuccess ? (
              <span className="flex items-center gap-2"><Check className="w-5 h-5" /> Added to Cart</span>
            ) : (
              "Add to Cart"
            )}
          </button>
        </div>

        {/* WhatsApp Inquiry */}
        <a 
          href={generateProductInquiryLink(
            process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15551234567",
            product.name,
            selectedColor
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full h-[56px] border border-[var(--color-brand-espresso)] text-[var(--color-brand-espresso)] font-medium rounded-sm hover:bg-[var(--color-brand-espresso)] hover:text-[var(--color-brand-cream)] transition-colors mb-12"
        >
          Inquire via WhatsApp →
        </a>

        {/* Accordions */}
        <div className="border-t border-[var(--color-brand-light)]">
          {[
            { id: "material", label: "Material & Craftsmanship", content: product.material },
            { id: "dimensions", label: "Dimensions & Fit", content: product.dimensions },
            { id: "care", label: "Care Instructions", content: "Spot clean with a damp cloth. Avoid prolonged exposure to direct sunlight. Use a leather conditioner on leather parts every 6 months." },
            { id: "shipping", label: "Shipping & Returns", content: "Free shipping on all orders. 30-day handcrafted guarantee and hassle-free returns." },
          ].map((section) => (
            <div key={section.id} className="border-b border-[var(--color-brand-light)]">
              <button 
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between py-5 text-left"
              >
                <span className="text-body font-medium text-[var(--color-brand-espresso)]">
                  {section.label}
                </span>
                {openSection === section.id ? (
                  <ChevronUp className="w-5 h-5 text-[var(--color-brand-taupe)]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[var(--color-brand-taupe)]" />
                )}
              </button>
              <div 
                className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  openSection === section.id ? "max-h-48 pb-5" : "max-h-0"
                )}
              >
                <p className="text-body-sm text-[var(--color-brand-taupe)] leading-relaxed">
                  {section.content}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
