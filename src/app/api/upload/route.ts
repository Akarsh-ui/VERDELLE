/**
 * Image Upload API Route — Cloudinary Integration Boundary
 *
 * Uploads images to Cloudinary when credentials are configured.
 * Returns a placeholder Unsplash URL when Cloudinary is not set up.
 *
 * Integration: Set real CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY,
 * and CLOUDINARY_API_SECRET in .env to activate live uploads.
 */

import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || "";
const API_KEY = process.env.CLOUDINARY_API_KEY || "";
const API_SECRET = process.env.CLOUDINARY_API_SECRET || "";

function isCloudinaryConfigured(): boolean {
  return (
    CLOUD_NAME.length > 2 &&
    !CLOUD_NAME.includes("demo") &&
    API_KEY.length > 5 &&
    !API_KEY.includes("placeholder") &&
    API_SECRET.length > 5 &&
    !API_SECRET.includes("placeholder")
  );
}

// Placeholder botanical images for demo mode
const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1620803366004-119b57f54cd6?auto=format&fit=crop&w=800&q=80",
];

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    // @ts-expect-error role on custom session
    const role = session?.user?.role;
    if (role !== "ADMIN" && role !== "STAFF") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided. Upload an image via the 'file' field." },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Accepted: JPEG, PNG, WebP, AVIF." },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File too large. Maximum size: 10MB." },
        { status: 400 }
      );
    }

    if (isCloudinaryConfigured()) {
      // Upload to Cloudinary via REST API (no SDK dependency needed)
      const buffer = Buffer.from(await file.arrayBuffer());
      const base64Image = `data:${file.type};base64,${buffer.toString("base64")}`;

      const timestamp = Math.round(Date.now() / 1000);

      // Generate signature
      const crypto = await import("crypto");
      const signatureString = `folder=verdelle/products&timestamp=${timestamp}${API_SECRET}`;
      const signature = crypto
        .createHash("sha1")
        .update(signatureString)
        .digest("hex");

      const uploadForm = new FormData();
      uploadForm.append("file", base64Image);
      uploadForm.append("api_key", API_KEY);
      uploadForm.append("timestamp", timestamp.toString());
      uploadForm.append("signature", signature);
      uploadForm.append("folder", "verdelle/products");

      const cloudinaryRes = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: uploadForm,
        }
      );

      if (!cloudinaryRes.ok) {
        const errData = await cloudinaryRes.json().catch(() => ({}));
        console.error("[Upload] Cloudinary error:", errData);
        return NextResponse.json(
          { error: "Image upload failed. Check Cloudinary credentials." },
          { status: 502 }
        );
      }

      const data = await cloudinaryRes.json();

      return NextResponse.json({
        url: data.secure_url,
        publicId: data.public_id,
        width: data.width,
        height: data.height,
        format: data.format,
      });
    }

    // Demo mode — return a random placeholder image
    const randomUrl =
      PLACEHOLDER_IMAGES[Math.floor(Math.random() * PLACEHOLDER_IMAGES.length)];

    return NextResponse.json({
      url: randomUrl,
      publicId: `demo/verdelle-${Date.now()}`,
      width: 800,
      height: 600,
      format: "jpg",
      demo: true,
      message:
        "Demo mode: Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in .env for live uploads.",
    });
  } catch (err: any) {
    console.error("[Upload] Error:", err);
    return NextResponse.json(
      { error: err.message || "Upload failed." },
      { status: 500 }
    );
  }
}

