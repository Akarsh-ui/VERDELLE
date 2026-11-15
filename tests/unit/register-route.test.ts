import { describe, it, expect } from "vitest";
import { POST } from "@/app/api/auth/register/route";
import { NextRequest } from "next/server";
import { UserService } from "@/services/user.service";

describe("Registration API Route (POST /api/auth/register)", () => {
  const uniqueEmail = `integration.botanist.${Date.now()}@verdelle.me`;

  it("should return 400 when name is missing or too short", async () => {
    const req = new NextRequest("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "A",
        email: uniqueEmail,
        password: "ValidPassword@123",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);

    const body = await res.json();
    expect(body.error).toContain("Full name must be at least 2 characters long.");
  });

  it("should return 400 when email is invalid", async () => {
    const req = new NextRequest("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Valid Name",
        email: "not-an-email",
        password: "ValidPassword@123",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);

    const body = await res.json();
    expect(body.error).toContain("Please provide a valid email address.");
  });

  it("should return 400 when password is under 6 characters", async () => {
    const req = new NextRequest("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Valid Name",
        email: uniqueEmail,
        password: "123",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);

    const body = await res.json();
    expect(body.error).toContain("Password must be at least 6 characters long.");
  });

  it("should return 201 and create user on valid registration", async () => {
    const req = new NextRequest("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Dr. Isla Verde",
        email: uniqueEmail,
        password: "SanctuaryPassword@2025",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);

    const body = await res.json();
    expect(body.message).toBe("Account created successfully.");
    expect(body.user.name).toBe("Dr. Isla Verde");
    expect(body.user.email).toBe(uniqueEmail.toLowerCase());
    expect(body.user.role).toBe("CUSTOMER");

    // Verify user can now authenticate
    const authResult = await UserService.authenticate(
      uniqueEmail,
      "SanctuaryPassword@2025"
    );
    expect(authResult).not.toBeNull();
    expect(authResult?.email).toBe(uniqueEmail.toLowerCase());
  });

  it("should return 409 Conflict when attempting to register duplicate email", async () => {
    const req = new NextRequest("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Dr. Isla Verde Clone",
        email: uniqueEmail,
        password: "AnotherPassword@999",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(409);

    const body = await res.json();
    expect(body.error).toContain("An account with this email address already exists.");
  });
});

