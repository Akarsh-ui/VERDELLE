import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { ReviewService } from "@/services/review.service";
import { z } from "zod";

const reviewSchema = z.object({
  plantId: z.string().min(1, "Plant ID is required"),
  rating: z.number().int().min(1, "Rating must be 1-5").max(5, "Rating must be 1-5"),
  comment: z
    .string()
    .min(10, "Review must be at least 10 characters")
    .max(1000, "Review must be under 1000 characters"),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const plantId = searchParams.get("plantId");

    if (!plantId) {
      return NextResponse.json(
        { error: "plantId query parameter is required" },
        { status: 400 }
      );
    }

    const reviews = await ReviewService.getPlantReviews(plantId);

    // Check if current user has already reviewed
    let hasUserReviewed = false;
    const session = await getServerSession(authOptions);
    // @ts-expect-error id on custom session
    const userId = session?.user?.id;
    if (userId) {
      hasUserReviewed = await ReviewService.hasUserReviewed(userId, plantId);
    }

    return NextResponse.json({ reviews, hasUserReviewed });
  } catch (err: any) {
    console.error("Reviews GET error:", err);
    return NextResponse.json(
      { error: "Failed to fetch reviews." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Authentication required to submit a review." },
        { status: 401 }
      );
    }

    // @ts-expect-error id on custom session
    const userId = session.user.id || "guest-customer";

    const body = await req.json();
    const result = reviewSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const review = await ReviewService.createReview({
      userId,
      plantId: result.data.plantId,
      rating: result.data.rating,
      comment: result.data.comment,
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (err: any) {
    console.error("Reviews POST error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to submit review." },
      { status: 500 }
    );
  }
}

