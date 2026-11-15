import { NextRequest, NextResponse } from "next/server";
import { PaymentService } from "@/services/payment.service";
import { OrderService } from "@/services/order.service";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";

    const isValid = PaymentService.verifyWebhookSignature(rawBody, signature);
    if (!isValid) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
    }

    const event = JSON.parse(rawBody);

    if (event.event === "payment.captured") {
      const paymentEntity = event.payload.payment.entity;
      const orderId = paymentEntity.order_id;
      const paymentId = paymentEntity.id;
      const receipt = paymentEntity.notes?.receipt || paymentEntity.description;

      if (receipt) {
        await OrderService.confirmPayment({
          orderNumber: receipt,
          razorpayOrderId: orderId,
          razorpayPaymentId: paymentId,
        });
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (err: any) {
    console.error("Webhook processing error:", err);
    return NextResponse.json({ error: "Webhook error" }, { status: 500 });
  }
}

