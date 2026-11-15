import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AuthProvider } from "@/components/providers/AuthProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173B2E",
};

export const metadata: Metadata = {
  title: "VERDÉLLE — Where Nature Meets Living | Premium Botanical Nursery",
  description:
    "Verdélle is an artisanal botanical lifestyle studio and premium online nursery offering architectural indoor plants, sustainable ceramic pottery, and intelligent care ecosystems.",
  keywords: [
    "indoor plants",
    "botanical nursery",
    "monstera deliciosa",
    "air purifying plants",
    "pet friendly plants",
    "luxury planters",
    "plant care guides",
  ],
  authors: [{ name: "VERDÉLLE Botanical Lifestyle Co." }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans selection:bg-sage-300/50">
        <AuthProvider>
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
