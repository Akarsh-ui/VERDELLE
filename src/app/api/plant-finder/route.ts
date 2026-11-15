import { NextRequest, NextResponse } from "next/server";
import { RecommendationService } from "@/services/recommendation.service";
import { z } from "zod";

const quizSchema = z.object({
  placement: z.enum(["Bedroom", "Living Room", "Balcony", "Garden", "Office"]),
  sunlight: z.enum(["low", "indirect", "direct"]),
  maintenance: z.enum(["beginner", "intermediate", "advanced"]),
  budget: z.number().positive(),
  hasPets: z.boolean(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = quizSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const recommendations = await RecommendationService.getRecommendations(result.data);

    return NextResponse.json({ recommendations });
  } catch (err: any) {
    console.error("Plant finder API error:", err);
    return NextResponse.json(
      { error: "Failed to generate botanical recommendations." },
      { status: 500 }
    );
  }
}

