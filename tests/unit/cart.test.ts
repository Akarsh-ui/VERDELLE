import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "@/store/cart-store";
import { PLANTS_DATA } from "@/lib/data/plants-data";

describe("CartStore (Zustand)", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it("should add plant to cart and update quantities", () => {
    const plant = PLANTS_DATA[0] as any;
    useCartStore.getState().addItem(plant, 1, "Terracotta Matte");

    expect(useCartStore.getState().items.length).toBe(1);
    expect(useCartStore.getState().getTotalItems()).toBe(1);

    // Add same plant again with same pot color
    useCartStore.getState().addItem(plant, 2, "Terracotta Matte");
    expect(useCartStore.getState().items.length).toBe(1);
    expect(useCartStore.getState().getTotalItems()).toBe(3);
  });

  it("should calculate correct subtotal with discounts", () => {
    const plant = PLANTS_DATA[0] as any; // price 1899, discountPrice 1699
    useCartStore.getState().addItem(plant, 2, "Terracotta Matte");

    const expectedSubtotal = (plant.discountPrice || plant.price) * 2;
    expect(useCartStore.getState().getSubtotal()).toBe(expectedSubtotal);
  });

  it("should remove plant from cart when quantity is set to 0", () => {
    const plant = PLANTS_DATA[0] as any;
    useCartStore.getState().addItem(plant, 1);
    useCartStore.getState().updateQuantity(plant.id, 0);

    expect(useCartStore.getState().items.length).toBe(0);
    expect(useCartStore.getState().getTotalItems()).toBe(0);
  });
});

