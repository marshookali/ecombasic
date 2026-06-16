import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string; // Composite ID: productId + color
  productId: string;
  name: string;
  price: number;
  color: string;
  image: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => void; // Using a computed approach or selector
  totalPrice: () => number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,

      addItem: (item) => {
        const id = `${item.productId}-${item.color}`;
        set((state) => {
          const existingItem = state.items.find((i) => i.id === id);
          if (existingItem) {
            return {
              items: state.items.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity + item.quantity } : i
              ),
              isCartOpen: true, // open cart when item added
            };
          }
          return {
            items: [...state.items, { ...item, id }],
            isCartOpen: true, // open cart when item added
          };
        });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }));
      },

      updateQuantity: (id, quantity) => {
        if (quantity < 1) return;
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity } : i
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      totalItems: () => {
        // Zustand doesn't strongly recommend getters in state that return primitives computed on the fly, 
        // but for simplicity it works. Or we can just compute it outside.
      },

      totalPrice: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
      },

      setCartOpen: (open) => {
        set({ isCartOpen: open });
      },
    }),
    {
      name: "classic-tote-cart",
      // persist only items, not cart open state
      partialize: (state) => ({ items: state.items }),
    }
  )
);
