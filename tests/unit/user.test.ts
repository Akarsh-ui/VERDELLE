import { describe, it, expect, beforeEach } from "vitest";
import { UserService, DuplicateEmailError } from "@/services/user.service";
import bcrypt from "bcryptjs";

describe("UserService (Authentication & Registration)", () => {
  const testEmail = `test.botanist.${Date.now()}@verdelle.me`;
  const testPassword = "BotanicalPassword@123";

  it("should successfully register a new user with bcrypt password hashing", async () => {
    const user = await UserService.createUser({
      name: "Camille Claudel",
      email: testEmail,
      password: testPassword,
      role: "CUSTOMER",
    });

    expect(user).toBeDefined();
    expect(user.id).toBeDefined();
    expect(user.name).toBe("Camille Claudel");
    expect(user.email).toBe(testEmail.toLowerCase());
    expect(user.role).toBe("CUSTOMER");

    // Verify stored user has real bcrypt hash and NOT plain password
    const stored = await UserService.findUserByEmail(testEmail);
    expect(stored).not.toBeNull();
    expect(stored?.passwordHash).toBeDefined();
    expect(stored?.passwordHash).not.toBe(testPassword);
    expect(stored?.passwordHash.startsWith("$2a$") || stored?.passwordHash.startsWith("$2b$")).toBe(true);

    const matches = await bcrypt.compare(testPassword, stored!.passwordHash);
    expect(matches).toBe(true);
  });

  it("should reject duplicate registration with the same email", async () => {
    await expect(
      UserService.createUser({
        name: "Camille Duplicate",
        email: testEmail,
        password: "AnotherPassword@456",
      })
    ).rejects.toThrow(DuplicateEmailError);
  });

  it("should authenticate with correct credentials", async () => {
    const authUser = await UserService.authenticate(testEmail, testPassword);
    expect(authUser).not.toBeNull();
    expect(authUser?.email).toBe(testEmail.toLowerCase());
    expect(authUser?.name).toBe("Camille Claudel");
    expect(authUser?.role).toBe("CUSTOMER");
  });

  it("should reject authentication with incorrect password", async () => {
    const authUser = await UserService.authenticate(testEmail, "WrongPassword@999");
    expect(authUser).toBeNull();
  });

  it("should reject authentication with non-existent email", async () => {
    const authUser = await UserService.authenticate("ghost.botanist@unknown.org", "AnyPassword@123");
    expect(authUser).toBeNull();
  });

  it("should authenticate built-in demo accounts without database", async () => {
    // Admin demo
    const adminUser = await UserService.authenticate("admin@verdelle.botanical", "Verdelle@2025");
    expect(adminUser).not.toBeNull();
    expect(adminUser?.role).toBe("ADMIN");
    expect(adminUser?.name).toBe("Victoria Laurent");

    // Staff demo
    const staffUser = await UserService.authenticate("staff@verdelle.botanical", "Verdelle@2025");
    expect(staffUser).not.toBeNull();
    expect(staffUser?.role).toBe("STAFF");

    // Customer demo
    const customerUser = await UserService.authenticate("customer@verdelle.botanical", "Verdelle@2025");
    expect(customerUser).not.toBeNull();
    expect(customerUser?.role).toBe("CUSTOMER");
  });
});

