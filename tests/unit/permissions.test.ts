import { describe, it, expect } from "vitest";
import { Role } from "@/types";

function canAccessDashboard(role: Role) {
  return role === "ADMIN" || role === "STAFF";
}

function canManageUserAccounts(role: Role) {
  return role === "ADMIN";
}

describe("Role-Based Access Control Logic", () => {
  it("should permit ADMIN to access all administrative resources", () => {
    const adminRole: Role = "ADMIN";
    expect(canAccessDashboard(adminRole)).toBe(true);
    expect(canManageUserAccounts(adminRole)).toBe(true);
  });

  it("should permit STAFF to access orders but not full user administration", () => {
    const staffRole: Role = "STAFF";
    expect(canAccessDashboard(staffRole)).toBe(true);
    expect(canManageUserAccounts(staffRole)).toBe(false);
  });

  it("should restrict CUSTOMER from accessing admin panel", () => {
    const customerRole: Role = "CUSTOMER";
    expect(canAccessDashboard(customerRole)).toBe(false);
    expect(canManageUserAccounts(customerRole)).toBe(false);
  });
});
