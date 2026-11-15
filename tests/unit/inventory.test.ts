import { describe, it, expect } from "vitest";
import { InventoryService } from "@/services/inventory.service";

describe("InventoryService", () => {
  it("should validate available stock correctly", async () => {
    // Monstera has stock 24 in seed data
    const result = await InventoryService.validateStock([
      { plantId: "plant-1", quantity: 2 },
    ]);
    expect(result.isValid).toBe(true);
    expect(result.insufficientItems.length).toBe(0);
  });

  it("should reject requests exceeding available inventory", async () => {
    // Monstera has stock 24, request 100
    const result = await InventoryService.validateStock([
      { plantId: "plant-1", quantity: 100 },
    ]);
    expect(result.isValid).toBe(false);
    expect(result.insufficientItems.length).toBe(1);
    expect(result.insufficientItems[0].requested).toBe(100);
  });
});

