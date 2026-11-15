import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Plant } from "@/types";

interface WishlistStore {
  items: Plant[];
  toggleWishlist: (plant: Plant) => void;
  isInWishlist: (plantId: string) => boolean;
  removeItem: (plantId: string) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggleWishlist: (plant) => {
        const exists = get().items.some((item) => item.id === plant.id);
        if (exists) {
          set((state) => ({
            items: state.items.filter((item) => item.id !== plant.id),
          }));
        } else {
          set((state) => ({
            items: [...state.items, plant],
          }));
        }
      },
      isInWishlist: (plantId) => {
        return get().items.some((item) => item.id === plantId);
      },
      removeItem: (plantId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== plantId),
        }));
      },
      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "verdelle-wishlist-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

