/**
 * Email Service — Resend Integration Boundary
 *
 * Sends transactional emails via Resend when RESEND_API_KEY is configured.
 * Gracefully no-ops when the key is a placeholder or unavailable.
 *
 * Integration: Install real Resend API key in .env to activate live sending.
 */

import { Resend } from "resend";

const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const EMAIL_FROM = process.env.EMAIL_FROM || "orders@verdelle.botanical";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

function isResendConfigured(): boolean {
  return (
    RESEND_API_KEY.length > 10 &&
    !RESEND_API_KEY.includes("placeholder") &&
    RESEND_API_KEY.startsWith("re_")
  );
}

function getResendClient(): Resend | null {
  if (!isResendConfigured()) {
    return null;
  }
  return new Resend(RESEND_API_KEY);
}

// ─── Brand-styled HTML wrapper ──────────────────────────────────────────────

function wrapInBrandTemplate(title: string, bodyHtml: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — VERDÉLLE</title>
</head>
<body style="margin:0;padding:0;background-color:#F7F5ED;font-family:'Inter',system-ui,-apple-system,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#F7F5ED;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.06);">
          <!-- Header -->
          <tr>
            <td style="background-color:#173B2E;padding:28px 32px;text-align:center;">
              <h1 style="margin:0;font-family:Georgia,serif;font-size:24px;color:#F7F5ED;letter-spacing:3px;">
                VERDÉLLE
              </h1>
              <p style="margin:4px 0 0;font-size:11px;color:#A7B99A;letter-spacing:2px;">
                WHERE NATURE MEETS LIVING
              </p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="padding:32px;">
              ${bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:24px 32px;background-color:#f9f8f3;border-top:1px solid #e8e5d8;text-align:center;">
              <p style="margin:0;font-size:11px;color:#6b7280;">
                © ${new Date().getFullYear()} VERDÉLLE Botanical Lifestyle Co. All rights reserved.
              </p>
              <p style="margin:6px 0 0;font-size:11px;color:#9ca3af;">
                <a href="${APP_URL}" style="color:#285B43;text-decoration:none;">Visit Store</a> &nbsp;·&nbsp;
                <a href="${APP_URL}/care" style="color:#285B43;text-decoration:none;">Care Guides</a> &nbsp;·&nbsp;
                <a href="${APP_URL}/contact" style="color:#285B43;text-decoration:none;">Contact</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ─── Email Methods ──────────────────────────────────────────────────────────

export class EmailService {
  /**
   * Order confirmation email
   */
  static async sendOrderConfirmation(order: {
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    total: number;
    itemsCount: number;
  }): Promise<boolean> {
    const resend = getResendClient();
    if (!resend) {
      console.log(
        `[Email] Order confirmation would be sent to ${order.customerEmail} for ${order.orderNumber} (Resend not configured)`
      );
      return false;
    }

    try {
      const html = wrapInBrandTemplate(
        "Order Confirmed",
        `
        <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-size:22px;color:#173B2E;">
          Order Confirmed 🌿
        </h2>
        <p style="margin:0 0 20px;font-size:14px;color:#374151;">
          Hello ${order.customerName}, thank you for your order!
        </p>
        <table width="100%" cellpadding="12" cellspacing="0" style="background-color:#f0f5f1;border-radius:12px;margin-bottom:20px;">
          <tr>
            <td style="font-size:12px;color:#6b7280;">Order Number</td>
            <td style="font-size:14px;font-weight:bold;color:#173B2E;text-align:right;">
              ${order.orderNumber}
            </td>
          </tr>
          <tr>
            <td style="font-size:12px;color:#6b7280;">Items</td>
            <td style="font-size:14px;color:#173B2E;text-align:right;">
              ${order.itemsCount} specimen(s)
            </td>
          </tr>
          <tr>
            <td style="font-size:12px;color:#6b7280;">Total</td>
            <td style="font-size:16px;font-weight:bold;color:#173B2E;text-align:right;">
              ₹${order.total.toLocaleString("en-IN")}
            </td>
          </tr>
        </table>
        <p style="font-size:13px;color:#374151;">
          Your botanical specimens are being carefully prepared for transit. We will notify you once your order is shipped.
        </p>
        <a href="${APP_URL}/orders/${order.orderNumber}" style="display:inline-block;margin-top:16px;padding:12px 28px;background-color:#173B2E;color:#F7F5ED;font-size:13px;font-weight:600;text-decoration:none;border-radius:10px;">
          Track Your Order →
        </a>
      `
      );

      await resend.emails.send({
        from: EMAIL_FROM,
        to: order.customerEmail,
        subject: `Order Confirmed — ${order.orderNumber} | VERDÉLLE`,
        html,
      });
      return true;
    } catch (err) {
      console.error("[Email] Failed to send order confirmation:", err);
      return false;
    }
  }

  /**
   * Shipping update email
   */
  static async sendShippingUpdate(order: {
    orderNumber: string;
    customerName: string;
    customerEmail: string;
    trackingNumber: string;
    carrier: string;
    estimatedDelivery: string;
  }): Promise<boolean> {
    const resend = getResendClient();
    if (!resend) {
      console.log(
        `[Email] Shipping update would be sent to ${order.customerEmail} (Resend not configured)`
      );
      return false;
    }

    try {
      const html = wrapInBrandTemplate(
        "Order Shipped",
        `
        <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-size:22px;color:#173B2E;">
          Your Plants Are On Their Way! 🚚🌱
        </h2>
        <p style="margin:0 0 20px;font-size:14px;color:#374151;">
          Hello ${order.customerName}, your order ${order.orderNumber} has been shipped.
        </p>
        <table width="100%" cellpadding="12" cellspacing="0" style="background-color:#f0f5f1;border-radius:12px;margin-bottom:20px;">
          <tr>
            <td style="font-size:12px;color:#6b7280;">Tracking Number</td>
            <td style="font-size:14px;font-weight:bold;color:#173B2E;text-align:right;">
              ${order.trackingNumber}
            </td>
          </tr>
          <tr>
            <td style="font-size:12px;color:#6b7280;">Carrier</td>
            <td style="font-size:14px;color:#173B2E;text-align:right;">${order.carrier}</td>
          </tr>
          <tr>
            <td style="font-size:12px;color:#6b7280;">Estimated Delivery</td>
            <td style="font-size:14px;color:#173B2E;text-align:right;">${order.estimatedDelivery}</td>
          </tr>
        </table>
        <a href="${APP_URL}/orders/${order.orderNumber}" style="display:inline-block;padding:12px 28px;background-color:#173B2E;color:#F7F5ED;font-size:13px;font-weight:600;text-decoration:none;border-radius:10px;">
          Track Delivery →
        </a>
      `
      );

      await resend.emails.send({
        from: EMAIL_FROM,
        to: order.customerEmail,
        subject: `Your Order Has Shipped — ${order.orderNumber} | VERDÉLLE`,
        html,
      });
      return true;
    } catch (err) {
      console.error("[Email] Failed to send shipping update:", err);
      return false;
    }
  }

  /**
   * Welcome email for new registrations
   */
  static async sendWelcomeEmail(user: {
    name: string;
    email: string;
  }): Promise<boolean> {
    const resend = getResendClient();
    if (!resend) {
      console.log(
        `[Email] Welcome email would be sent to ${user.email} (Resend not configured)`
      );
      return false;
    }

    try {
      const html = wrapInBrandTemplate(
        "Welcome to VERDÉLLE",
        `
        <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-size:22px;color:#173B2E;">
          Welcome to the Garden, ${user.name}! 🌿
        </h2>
        <p style="margin:0 0 16px;font-size:14px;color:#374151;line-height:1.6;">
          Thank you for joining the VERDÉLLE botanical community. We are delighted to help you discover
          plants that transform your living spaces into thriving ecosystems.
        </p>
        <p style="margin:0 0 24px;font-size:14px;color:#374151;">
          Here are a few things to explore:
        </p>
        <ul style="margin:0 0 24px;padding-left:20px;font-size:13px;color:#374151;line-height:1.8;">
          <li><strong>Smart Plant Finder</strong> — Get personalized recommendations</li>
          <li><strong>My Verdélle Garden</strong> — Track your plant care routines</li>
          <li><strong>Care Guides</strong> — Expert botanical care instructions</li>
        </ul>
        <a href="${APP_URL}/shop" style="display:inline-block;padding:12px 28px;background-color:#173B2E;color:#F7F5ED;font-size:13px;font-weight:600;text-decoration:none;border-radius:10px;">
          Explore Our Collection →
        </a>
      `
      );

      await resend.emails.send({
        from: EMAIL_FROM,
        to: user.email,
        subject: "Welcome to VERDÉLLE — Where Nature Meets Living 🌿",
        html,
      });
      return true;
    } catch (err) {
      console.error("[Email] Failed to send welcome email:", err);
      return false;
    }
  }

  /**
   * Plant care reminder email
   */
  static async sendCareReminder(user: {
    name: string;
    email: string;
    plantName: string;
    taskType: string;
  }): Promise<boolean> {
    const resend = getResendClient();
    if (!resend) {
      console.log(
        `[Email] Care reminder would be sent to ${user.email} for ${user.plantName} (Resend not configured)`
      );
      return false;
    }

    const taskVerb =
      user.taskType === "WATER"
        ? "water"
        : user.taskType === "FERTILIZE"
          ? "fertilize"
          : user.taskType === "REPOT"
            ? "repot"
            : user.taskType === "PRUNE"
              ? "prune"
              : "mist";

    try {
      const html = wrapInBrandTemplate(
        "Care Reminder",
        `
        <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-size:22px;color:#173B2E;">
          Time to ${taskVerb} your ${user.plantName} 💧
        </h2>
        <p style="margin:0 0 20px;font-size:14px;color:#374151;line-height:1.6;">
          Hello ${user.name}, your ${user.plantName} is due for ${taskVerb === "water" ? "watering" : taskVerb + "ing"} today.
          Regular care keeps your botanical companion healthy and thriving!
        </p>
        <a href="${APP_URL}/garden" style="display:inline-block;padding:12px 28px;background-color:#173B2E;color:#F7F5ED;font-size:13px;font-weight:600;text-decoration:none;border-radius:10px;">
          View My Garden →
        </a>
      `
      );

      await resend.emails.send({
        from: EMAIL_FROM,
        to: user.email,
        subject: `🌱 Care Reminder: Time to ${taskVerb} your ${user.plantName} | VERDÉLLE`,
        html,
      });
      return true;
    } catch (err) {
      console.error("[Email] Failed to send care reminder:", err);
      return false;
    }
  }
}

