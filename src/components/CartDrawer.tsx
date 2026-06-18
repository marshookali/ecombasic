"use client";

import { useCartStore } from "@/lib/store";
import { formatPrice, generateWhatsAppLink, cn } from "@/lib/utils";
import { X, Trash2, Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function CartDrawer() {
  const { items, isCartOpen, setCartOpen, removeItem, updateQuantity, totalPrice } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-[var(--color-brand-black)]/40 z-[60] transition-opacity"
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* Drawer */}
      <div 
        className={cn(
          "fixed top-0 right-0 bottom-0 w-full sm:w-[400px] bg-[var(--color-brand-white)] z-[70] transform transition-transform duration-300 ease-premium flex flex-col",
          isCartOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-brand-light)] bg-[var(--color-brand-espresso)] text-[var(--color-brand-cream)]">
          <h2 className="font-playfair text-2xl font-bold">Your Cart</h2>
          <button 
            onClick={() => setCartOpen(false)}
            className="hover:opacity-70 transition-opacity"
            aria-label="Close cart"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[var(--color-brand-light)] flex items-center justify-center mb-2">
                <span className="text-[var(--color-brand-taupe)]">Empty</span>
              </div>
              <p className="text-body-lg text-[var(--color-brand-espresso)]">Your cart is empty</p>
              <button 
                onClick={() => setCartOpen(false)}
                className="mt-4 text-[var(--color-brand-espresso)] underline hover:text-[var(--color-brand-taupe)] transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-6 border-b border-[var(--color-brand-light)]">
                  <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0 bg-[var(--color-brand-light)] relative">
                    <Image 
                      src={item.image} 
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-body font-medium text-[var(--color-brand-espresso)] leading-tight">{item.name}</h3>
                        <p className="text-caption text-[var(--color-brand-taupe)] mt-1">{item.color}</p>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-[var(--color-brand-taupe)] hover:text-red-500 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-auto pt-2">
                      <div className="flex items-center border border-[var(--color-brand-taupe)] rounded-sm">
                        <button 
                          className="px-2 py-1 hover:bg-[var(--color-brand-light)] text-[var(--color-brand-espresso)]"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-body-sm w-6 text-center text-[var(--color-brand-espresso)]">{item.quantity}</span>
                        <button 
                          className="px-2 py-1 hover:bg-[var(--color-brand-light)] text-[var(--color-brand-espresso)]"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-body font-semibold text-[var(--color-brand-espresso)]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[var(--color-brand-light)] p-6 bg-[var(--color-brand-white)]">
            <div className="flex justify-between items-center mb-2">
              <span className="text-body text-[var(--color-brand-espresso)]">Subtotal</span>
              <span className="text-body-lg font-semibold text-[var(--color-brand-espresso)]">
                {formatPrice(totalPrice())}
              </span>
            </div>
            <p className="text-caption text-[var(--color-brand-taupe)] mb-6">
              Shipping calculated at checkout
            </p>
            
            <a 
              href={generateWhatsAppLink(
                process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15551234567",
                items,
                totalPrice()
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setCartOpen(false)}
              className="w-full h-14 bg-[var(--color-brand-espresso)] text-[var(--color-brand-cream)] rounded-sm flex items-center justify-center font-medium hover:bg-[#2A1810] hover:-translate-y-[1px] transition-all shadow-sm hover:shadow-md"
            >
              Proceed to WhatsApp Order
            </a>
            
            <button 
              onClick={() => setCartOpen(false)}
              className="w-full mt-4 text-center text-[var(--color-brand-espresso)] text-body-sm hover:underline"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
