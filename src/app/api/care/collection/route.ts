import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PlantCareService } from "@/services/plant-care.service";
import { z } from "zod";

const addCollectionSchema = z.object({
  plantId: z.string(),
  nickname: z.string().min(1, "Nickname required"),
  location: z.string().default("Living Room"),
  notes: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    // @ts-expect-error id on session
    const userId = session?.user?.id || "user-customer-demo";

    const body = await req.json();
    const result = addCollectionSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const created = await PlantCareService.addPlantToCollection({
      userId,
      ...result.data,
    });

    return NextResponse.json({ collection: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to add plant." },
      { status: 500 }
    );
  }
}

