import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { OrderService } from "@/services/order.service";
import { z } from "zod";

const createOrderSchema = z.object({
  items: z.array(
    z.object({
      plantId: z.string(),
      quantity: z.number().int().positive(),
      potColor: z.string().optional(),
    })
  ).min(1, "Cart must contain at least one plant."),
  deliveryOption: z.enum(["STANDARD", "EXPRESS"]),
  address: z.object({
    fullName: z.string().min(2, "Full name required"),
    phone: z.string().min(8, "Valid phone number required"),
    street: z.string().min(3, "Street address required"),
    apartment: z.string().optional(),
    city: z.string().min(2, "City required"),
    state: z.string().min(2, "State required"),
    postalCode: z.string().min(5, "Postal code required"),
    country: z.string().optional(),
  }),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    // @ts-expect-error id on custom session
    const userId = session?.user?.id || "guest-customer";

    const body = await req.json();
    const result = createOrderSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { order, razorpayOrder } = await OrderService.createOrder({
      userId,
      ...result.data,
    });

    return NextResponse.json(
      {
        orderId: order.id,
        orderNumber: order.orderNumber,
        total: order.total,
        razorpayOrder,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Order creation route error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to create order." },
      { status: 500 }
    );
  }
}

