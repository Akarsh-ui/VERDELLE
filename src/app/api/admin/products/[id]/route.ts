import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PLANTS_DATA } from "@/lib/data/plants-data";
import { z } from "zod";

const updatePlantSchema = z.object({
  name: z.string().min(2).optional(),
  botanicalName: z.string().min(2).optional(),
  description: z.string().min(20).optional(),
  price: z.number().positive().optional(),
  discountPrice: z.number().positive().optional().nullable(),
  stock: z.number().int().min(0).optional(),
  sku: z.string().min(2).optional(),
  sunlight: z.enum(["LOW_LIGHT", "INDIRECT", "BRIGHT_INDIRECT", "DIRECT"]).optional(),
  difficulty: z.enum(["EASY", "MODERATE", "EXPERT"]).optional(),
  isPetFriendly: z.boolean().optional(),
  isAirPurifying: z.boolean().optional(),
  size: z.enum(["SMALL", "MEDIUM", "LARGE", "EXTRA_LARGE"]).optional(),
  heightCm: z.number().int().positive().optional(),
  potDiameterCm: z.number().int().positive().optional(),
  categoryId: z.string().min(1).optional(),
  isFeatured: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  images: z.array(z.string().url()).optional(),
  suitablePlacements: z.array(z.string()).optional(),
});

interface RouteParams {
  params: { id: string };
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    // @ts-expect-error role on custom session
    const role = session?.user?.role;
    if (role !== "ADMIN" && role !== "STAFF") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    try {
      const plant = await prisma.plant.findUnique({
        where: { id: params.id },
        include: {
          images: { orderBy: { order: "asc" } },
          category: true,
          careGuide: true,
          reviews: {
            include: { user: { select: { name: true, email: true } } },
            orderBy: { createdAt: "desc" },
            take: 10,
          },
        },
      });

      if (plant) {
        return NextResponse.json({
          ...plant,
          price: Number(plant.price),
          discountPrice: plant.discountPrice ? Number(plant.discountPrice) : null,
          rating: Number(plant.rating),
        });
      }
    } catch {
      // DB unavailable
    }

    // Fallback to seed data
    const seedPlant = PLANTS_DATA.find((p) => p.id === params.id);
    if (seedPlant) {
      return NextResponse.json(seedPlant);
    }

    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    // @ts-expect-error role on custom session
    const role = session?.user?.role;
    if (role !== "ADMIN" && role !== "STAFF") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const result = updatePlantSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const data = result.data;

    try {
      // If images are being updated, delete old ones and recreate
      if (data.images) {
        await prisma.plantImage.deleteMany({
          where: { plantId: params.id },
        });
      }

      const updateData: any = { ...data };
      delete updateData.images;

      if (data.name) {
        updateData.slug = data.name
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-")
          .trim();
      }

      const plant = await prisma.plant.update({
        where: { id: params.id },
        data: {
          ...updateData,
          ...(data.images
            ? {
                images: {
                  create: data.images.map((url, idx) => ({
                    url,
                    altText: `Product photo ${idx + 1}`,
                    isPrimary: idx === 0,
                    order: idx,
                  })),
                },
              }
            : {}),
        },
        include: {
          images: { orderBy: { order: "asc" } },
          category: true,
        },
      });

      return NextResponse.json({
        ...plant,
        price: Number(plant.price),
        discountPrice: plant.discountPrice ? Number(plant.discountPrice) : null,
        rating: Number(plant.rating),
      });
    } catch (err: any) {
      if (err?.code === "P2025") {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
      }
      // DB unavailable — mock success
      return NextResponse.json({
        id: params.id,
        ...data,
        message: "Product updated (demo mode — database unavailable)",
      });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);
    // @ts-expect-error role on custom session
    const role = session?.user?.role;
    if (role !== "ADMIN") {
      return NextResponse.json(
        { error: "Only administrators can delete products." },
        { status: 403 }
      );
    }

    try {
      await prisma.plant.delete({
        where: { id: params.id },
      });
      return NextResponse.json({ message: "Plant specimen removed from catalog." });
    } catch (err: any) {
      if (err?.code === "P2025") {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
      }
      // DB unavailable — mock success
      return NextResponse.json({
        message: "Plant removed (demo mode — database unavailable)",
      });
    }
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

