import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Plant } from "@/types";

export interface CartItemState {
  plant: Plant;
  quantity: number;
  selectedPotColor: string;
}

interface CartStore {
  items: CartItemState[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (plant: Plant, quantity?: number, potColor?: string) => void;
  removeItem: (plantId: string) => void;
  updateQuantity: (plantId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      addItem: (plant, quantity = 1, potColor = "Terracotta") => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.plant.id === plant.id && item.selectedPotColor === potColor
          );

          if (existingIndex > -1) {
            const updated = [...state.items];
            updated[existingIndex].quantity += quantity;
            return { items: updated, isOpen: true };
          }

          return {
            items: [...state.items, { plant, quantity, selectedPotColor: potColor }],
            isOpen: true,
          };
        });
      },

      removeItem: (plantId) => {
        set((state) => ({
          items: state.items.filter((item) => item.plant.id !== plantId),
        }));
      },

      updateQuantity: (plantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(plantId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.plant.id === plantId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotalItems: () => {
        return get().items.reduce((acc, item) => acc + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce((acc, item) => {
          const price = item.plant.discountPrice ?? item.plant.price;
          return acc + price * item.quantity;
        }, 0);
      },
    }),
    {
      name: "verdelle-cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

