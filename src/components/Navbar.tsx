"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Search, ShoppingCart } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  const cartItems = useCartStore((state) => state.items);
  const setCartOpen = useCartStore((state) => state.setCartOpen);
  const totalCartItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#EDE8E0]/95 backdrop-blur-md shadow-sm"
          : "bg-[#EDE8E0]"
      )}
    >
      <div className="w-full px-4 md:px-8 py-3 flex items-center gap-4 md:gap-6">
        {/* Left: Logo */}
        <Link href="/" className="shrink-0">
          <div className="w-[46px] h-[46px] rounded-full border-[3px] border-[#A88860]/70 flex items-center justify-center bg-white shadow-sm">
            <span className="font-playfair font-bold text-base text-[#5D4037] leading-none">CT</span>
          </div>
        </Link>

        {/* Center: Search Bar */}
        <div className="relative flex items-center flex-1 min-w-0">
          <Search
            className="absolute left-5 w-5 h-5 text-[#B5A898]"
            strokeWidth={2}
          />
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full h-12 pl-14 pr-6 rounded-full bg-[#F7F4F0] border border-[#E8E3DB] focus:outline-none focus:ring-2 focus:ring-[#C4B8A8]/40 focus:border-transparent text-[#5D4E3D] placeholder:text-[#B5A898] transition-all font-inter text-[15px]"
          />
        </div>

        {/* Right: Cart Icon */}
        <button
          className="shrink-0 text-[#A88860] hover:text-[#5D4037] transition-colors relative"
          onClick={() => setCartOpen(true)}
          aria-label="Cart"
        >
          <ShoppingCart className="w-7 h-7" strokeWidth={1.5} />
          {totalCartItems > 0 && (
            <span className="absolute -top-1.5 -right-2.5 bg-[#4A3B32] text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center border-2 border-[#EDE8E0]">
              {totalCartItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
