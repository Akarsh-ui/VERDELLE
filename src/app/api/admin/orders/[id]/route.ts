import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminService } from "@/services/admin.service";
import { z } from "zod";

const updateOrderStatusSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"]),
  note: z.string().max(500).optional(),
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
      const order = await prisma.order.findUnique({
        where: { id: params.id },
        include: {
          items: {
            include: {
              plant: {
                include: { images: { take: 1, orderBy: { order: "asc" } } },
              },
            },
          },
          user: { select: { name: true, email: true, role: true } },
          address: true,
          payment: true,
          shipment: true,
          statusHistory: { orderBy: { createdAt: "desc" } },
        },
      });

      if (order) {
        return NextResponse.json({
          ...order,
          subtotal: Number(order.subtotal),
          shippingFee: Number(order.shippingFee),
          tax: Number(order.tax),
          total: Number(order.total),
          items: order.items.map((item) => ({
            ...item,
            plantPrice: Number(item.plantPrice),
            subtotal: Number(item.subtotal),
          })),
          payment: order.payment
            ? { ...order.payment, amount: Number(order.payment.amount) }
            : null,
        });
      }
    } catch {
      // DB unavailable
    }

    return NextResponse.json(
      { error: "Order not found" },
      { status: 404 }
    );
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
    const result = updateOrderStatusSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const success = await AdminService.updateOrderStatus(
      params.id,
      result.data.status,
      result.data.note
    );

    if (success) {
      return NextResponse.json({
        message: `Order status updated to ${result.data.status}`,
      });
    }

    return NextResponse.json(
      { error: "Failed to update order status" },
      { status: 500 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Server error" },
      { status: 500 }
    );
  }
}

