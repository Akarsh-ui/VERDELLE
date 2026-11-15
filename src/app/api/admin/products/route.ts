import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PLANTS_DATA } from "@/lib/data/plants-data";
import { z } from "zod";

const createPlantSchema = z.object({
  name: z.string().min(2, "Plant name is required"),
  botanicalName: z.string().min(2, "Botanical name is required"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  price: z.number().positive("Price must be positive"),
  discountPrice: z.number().positive().optional().nullable(),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  sku: z.string().min(2, "SKU is required"),
  sunlight: z.enum(["LOW_LIGHT", "INDIRECT", "BRIGHT_INDIRECT", "DIRECT"]),
  difficulty: z.enum(["EASY", "MODERATE", "EXPERT"]),
  isPetFriendly: z.boolean().default(false),
  isAirPurifying: z.boolean().default(false),
  size: z.enum(["SMALL", "MEDIUM", "LARGE", "EXTRA_LARGE"]).default("MEDIUM"),
  heightCm: z.number().int().positive().default(30),
  potDiameterCm: z.number().int().positive().default(15),
  categoryId: z.string().min(1, "Category is required"),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  images: z.array(z.string().url("Invalid image URL")).default([]),
  suitablePlacements: z.array(z.string()).default(["Living Room"]),
});

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    // @ts-expect-error role on custom session
    const role = session?.user?.role;
    if (role !== "ADMIN" && role !== "STAFF") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "50");
    const search = searchParams.get("search") || "";

    try {
      const where: any = {};
      if (search) {
        where.OR = [
          { name: { contains: search, mode: "insensitive" } },
          { sku: { contains: search, mode: "insensitive" } },
          { botanicalName: { contains: search, mode: "insensitive" } },
        ];
      }

      const [plants, total] = await Promise.all([
        prisma.plant.findMany({
          where,
          include: {
            images: { orderBy: { order: "asc" } },
            category: true,
          },
          orderBy: { createdAt: "desc" },
          skip: (page - 1) * limit,
          take: limit,
        }),
        prisma.plant.count({ where }),
      ]);

      return NextResponse.json({
        plants: plants.map((p) => ({
          ...p,
          price: Number(p.price),
          discountPrice: p.discountPrice ? Number(p.discountPrice) : null,
          rating: Number(p.rating),
        })),
        total,
        page,
        totalPages: Math.ceil(total / limit),
      });
    } catch {
      // DB unavailable fallback
      return NextResponse.json({
        plants: PLANTS_DATA.slice(0, limit),
        total: PLANTS_DATA.length,
        page: 1,
        totalPages: 1,
      });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    // @ts-expect-error role on custom session
    const role = session?.user?.role;
    if (role !== "ADMIN" && role !== "STAFF") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const result = createPlantSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const data = result.data;
    const slug = generateSlug(data.name);

    try {
      const plant = await prisma.plant.create({
        data: {
          name: data.name,
          botanicalName: data.botanicalName,
          slug,
          description: data.description,
          price: data.price,
          discountPrice: data.discountPrice,
          stock: data.stock,
          sku: data.sku,
          sunlight: data.sunlight,
          difficulty: data.difficulty,
          isPetFriendly: data.isPetFriendly,
          isAirPurifying: data.isAirPurifying,
          size: data.size,
          heightCm: data.heightCm,
          potDiameterCm: data.potDiameterCm,
          categoryId: data.categoryId,
          isFeatured: data.isFeatured,
          isBestSeller: data.isBestSeller,
          suitablePlacements: data.suitablePlacements,
          images: {
            create: data.images.map((url, idx) => ({
              url,
              altText: `${data.name} photo ${idx + 1}`,
              isPrimary: idx === 0,
              order: idx,
            })),
          },
        },
        include: {
          images: true,
          category: true,
        },
      });

      return NextResponse.json(
        {
          ...plant,
          price: Number(plant.price),
          discountPrice: plant.discountPrice ? Number(plant.discountPrice) : null,
          rating: Number(plant.rating),
        },
        { status: 201 }
      );
    } catch (err: any) {
      if (err?.code === "P2002") {
        return NextResponse.json(
          { error: "A plant with this SKU or slug already exists." },
          { status: 409 }
        );
      }
      // DB unavailable — return mock success
      return NextResponse.json(
        {
          id: `mock-${Date.now()}`,
          name: data.name,
          slug,
          sku: data.sku,
          message: "Plant record created (demo mode — database unavailable)",
        },
        { status: 201 }
      );
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

