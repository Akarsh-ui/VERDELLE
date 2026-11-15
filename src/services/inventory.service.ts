import { prisma } from "@/lib/prisma";
import { PLANTS_DATA } from "@/lib/data/plants-data";

export interface StockValidationItem {
  plantId: string;
  quantity: number;
}

export class InventoryService {
  /**
   * Validate stock availability for a list of items before checkout
   */
  static async validateStock(items: StockValidationItem[]) {
    const insufficientItems: { plantId: string; plantName: string; available: number; requested: number }[] = [];

    for (const item of items) {
      try {
        const plant = await prisma.plant.findUnique({
          where: { id: item.plantId },
          select: { id: true, name: true, stock: true },
        });

        if (plant) {
          if (plant.stock < item.quantity) {
            insufficientItems.push({
              plantId: plant.id,
              plantName: plant.name,
              available: plant.stock,
              requested: item.quantity,
            });
          }
          continue;
        }
      } catch {
        // Fallback to static data
      }

      const seedPlant = PLANTS_DATA.find((p) => p.id === item.plantId);
      if (seedPlant && seedPlant.stock < item.quantity) {
        insufficientItems.push({
          plantId: seedPlant.id,
          plantName: seedPlant.name,
          available: seedPlant.stock,
          requested: item.quantity,
        });
      }
    }

    return {
      isValid: insufficientItems.length === 0,
      insufficientItems,
    };
  }

  /**
   * Deduct stock in transaction after confirmed payment
   */
  static async deductStock(items: { plantId: string; quantity: number }[]) {
    try {
      for (const item of items) {
        await prisma.plant.update({
          where: { id: item.plantId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });
      }
      return true;
    } catch (err) {
      console.error("Stock decrement error:", err);
      return false;
    }
  }

  /**
   * Restock if order is cancelled
   */
  static async restoreStock(items: { plantId: string; quantity: number }[]) {
    try {
      for (const item of items) {
        await prisma.plant.update({
          where: { id: item.plantId },
          data: {
            stock: {
              increment: item.quantity,
            },
          },
        });
      }
      return true;
    } catch {
      return false;
    }
  }
}

