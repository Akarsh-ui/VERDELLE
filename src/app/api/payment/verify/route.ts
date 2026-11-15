import { NextRequest, NextResponse } from "next/server";
import { OrderService } from "@/services/order.service";
import { z } from "zod";

const verifySchema = z.object({
  orderNumber: z.string(),
  razorpayOrderId: z.string(),
  razorpayPaymentId: z.string(),
  razorpaySignature: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = verifySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const verificationResult = await OrderService.confirmPayment(result.data);

    return NextResponse.json({
      message: "Payment successfully verified & botanical order confirmed.",
      ...verificationResult,
    });
  } catch (err: any) {
    console.error("Payment verification route error:", err);
    return NextResponse.json(
      { error: err.message || "Payment verification failed." },
      { status: 400 }
    );
  }
}
