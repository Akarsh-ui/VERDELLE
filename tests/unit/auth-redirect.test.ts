import { describe, it, expect } from "vitest";
import { authOptions } from "@/lib/auth";

describe("NextAuth Redirect Callback Security & URL Validation", () => {
  const baseUrl = "https://verdelle-orcin.vercel.app";
  const redirectCallback = authOptions.callbacks?.redirect;

  if (!redirectCallback) {
    throw new Error("authOptions.callbacks.redirect is not defined");
  }

  it("should preserve valid internal relative paths", async () => {
    const result = await redirectCallback({ url: "/garden", baseUrl });
    expect(result).toBe("https://verdelle-orcin.vercel.app/garden");

    const ordersResult = await redirectCallback({ url: "/orders?id=ord-101", baseUrl });
    expect(ordersResult).toBe("https://verdelle-orcin.vercel.app/orders?id=ord-101");

    const adminResult = await redirectCallback({ url: "/admin/products/new", baseUrl });
    expect(adminResult).toBe("https://verdelle-orcin.vercel.app/admin/products/new");
  });

  it("should preserve valid same-origin absolute URLs", async () => {
    const result = await redirectCallback({
      url: "https://verdelle-orcin.vercel.app/checkout?step=payment",
      baseUrl,
    });
    expect(result).toBe("https://verdelle-orcin.vercel.app/checkout?step=payment");
  });

  it("should reject external origins and fall back to baseUrl", async () => {
    const result = await redirectCallback({
      url: "https://evil-phishing.com/steal-credentials",
      baseUrl,
    });
    expect(result).toBe(baseUrl);
  });

  it("should reject protocol-relative and backslash URLs", async () => {
    expect(await redirectCallback({ url: "//evil.com", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "/\\evil.com", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "\\\\evil.com", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "\\evil.com", baseUrl })).toBe(baseUrl);
  });

  it("should reject dangerous schemes", async () => {
    expect(await redirectCallback({ url: "javascript:alert(1)", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "data:text/html,<html>", baseUrl })).toBe(baseUrl);
  });

  it("should reject /login and /register redirect loops using pathname validation", async () => {
    expect(await redirectCallback({ url: "/login", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "/login?error=CredentialsSignin", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "/register", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "/register?step=profile", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "https://verdelle-orcin.vercel.app/login", baseUrl })).toBe(baseUrl);
    expect(await redirectCallback({ url: "/api/auth/signin", baseUrl })).toBe(baseUrl);
  });

  it("should NOT falsely reject valid internal routes containing 'login' in query params", async () => {
    const result = await redirectCallback({
      url: "/shop?search=login-pot",
      baseUrl,
    });
    expect(result).toBe("https://verdelle-orcin.vercel.app/shop?search=login-pot");
  });
});
