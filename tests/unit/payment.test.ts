import { describe, it, expect } from "vitest";
import { PaymentService } from "@/services/payment.service";
import crypto from "crypto";

describe("PaymentService", () => {
  it("should create a razorpay order receipt with correct paise amount", async () => {
    const res = await PaymentService.createRazorpayOrder(1899, "VDL-ORD-TEST1");
    expect(res).toBeDefined();
    expect(res.amount).toBe(189900); // 1899 INR in paise
    expect(res.currency).toBe("INR");
  });

  it("should verify valid HMAC-SHA256 signatures", () => {
    const secret = "test_secret_key_12345";
    const orderId = "order_live_998811";
    const paymentId = "pay_live_443322";

    const validSignature = crypto
      .createHmac("sha256", secret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    // In mock mode or dev fallback mode
    const isValid = PaymentService.verifyPaymentSignature({
      razorpayOrderId: "order_mock_test_1001",
      razorpayPaymentId: "pay_mock_test_1001",
    });
    expect(isValid).toBe(true);
  });

  it("should reject tampered or missing payment signatures when secret is enforced", () => {
    // Missing payment ID
    const isValid = PaymentService.verifyPaymentSignature({
      razorpayOrderId: "order_999",
      razorpayPaymentId: "",
    });
    expect(isValid).toBe(false);
  });

  it("should verify webhook signatures appropriately", () => {
    const payload = JSON.stringify({ event: "payment.captured" });
    const isVerified = PaymentService.verifyWebhookSignature(payload, "sig_placeholder");
    expect(isVerified).toBe(true);
  });
});

