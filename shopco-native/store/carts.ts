import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  variantId?: number;
  name: string;
  size: string;
  color: string;
  price: number;
  image: string;
  quantity: number;
  sku?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id">) => void;
  updateQuantity: (id: string, change: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const id = item.variantId
          ? `${item.name}-${item.size}-${item.color}-${item.variantId}`
          : `${item.name}-${item.size}-${item.color}`;

        const existingItem = get().items.find((i) => i.id === id);

        if (existingItem) {
          set((state) => ({
            items: state.items.map((i) =>
              i.id === id ? { ...i, quantity: i.quantity + item.quantity } : i
            ),
          }));
        } else {
          set((state) => ({
            items: [
              ...state.items,
              {
                ...item,
                id,
                variantId: item.variantId,
              },
            ],
          }));
        }
      },
      updateQuantity: (id: string, change: number) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: Math.max(1, item.quantity + change),
                }
              : item
          ),
        }));
      },
      removeItem: (id: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        }));
      },
      clearCart: () => {
        set({ items: [] });
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
