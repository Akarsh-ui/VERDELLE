import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { UserService, DuplicateEmailError } from "@/services/user.service";

const registerSchema = z.object({
  name: z
    .string()
    .min(2, "Full name must be at least 2 characters long.")
    .max(80, "Full name cannot exceed 80 characters."),
  email: z
    .string()
    .email("Please provide a valid email address.")
    .max(120, "Email cannot exceed 120 characters."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long.")
    .max(100, "Password cannot exceed 100 characters."),
});

export async function POST(req: NextRequest) {
  try {
    let body: any;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload provided." },
        { status: 400 }
      );
    }

    const result = registerSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0].message },
        { status: 400 }
      );
    }

    const { name, email, password } = result.data;

    const user = await UserService.createUser({
      name,
      email,
      password,
      role: "CUSTOMER",
    });

    return NextResponse.json(
      {
        message: "Account created successfully.",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (err: any) {
    if (err instanceof DuplicateEmailError) {
      return NextResponse.json(
        { error: err.message },
        { status: 409 }
      );
    }

    console.error("[Registration Error]:", err);
    return NextResponse.json(
      { error: err.message || "Registration service encountered an error. Please try again." },
      { status: 500 }
    );
  }
}
