"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Sprout,
  Package,
  Layers,
  Users,
  BarChart3,
  ExternalLink,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Boxes,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Products Catalog", href: "/admin/products", icon: Sprout },
    { name: "Inventory & Stock", href: "/admin/inventory", icon: Boxes },
    { name: "Order Management", href: "/admin/orders", icon: Package },
    { name: "Customers", href: "/admin/customers", icon: Users },
    { name: "Sales Analytics", href: "/admin/analytics", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-sage-50/40 flex flex-col lg:flex-row">
      {/* Mobile Header Bar */}
      <div className="lg:hidden bg-forest-900 text-ivory px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-1 rounded-lg hover:bg-forest-800"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-serif font-bold text-lg">VERDÉLLE Admin</span>
        </div>
        <Link
          href="/"
          className="text-xs text-sage-200 flex items-center gap-1 hover:text-ivory"
        >
          <span>Store</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Sidebar for Desktop & Mobile */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-forest-900 text-ivory flex flex-col justify-between p-6 transition-transform duration-300 lg:translate-x-0 lg:static lg:h-screen lg:sticky lg:top-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div>
          {/* Logo & Role Pill */}
          <div className="flex items-center justify-between pb-6 border-b border-forest-800">
            <Link href="/admin" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gold-400/20 text-gold-400 flex items-center justify-center font-bold">
                <Sprout className="w-4 h-4" />
              </div>
              <div>
                <h1 className="font-serif text-lg font-bold tracking-wider text-ivory leading-none">
                  VERDÉLLE
                </h1>
                <span className="text-[10px] uppercase tracking-widest text-gold-300 font-semibold">
                  Admin Command
                </span>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-sage-300 hover:text-ivory"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Current User Pill */}
          <div className="mt-4 p-3 rounded-2xl bg-forest-800/80 border border-forest-700/60 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-forest-700 text-ivory flex items-center justify-center text-xs font-bold">
              {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : "A"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-ivory truncate">
                {session?.user?.name || "Administrator"}
              </p>
              <span className="inline-block text-[9px] font-bold uppercase text-gold-300 bg-forest-900/80 px-1.5 py-0.2 rounded">
                {/* @ts-expect-error role on session */}
                {session?.user?.role || "ADMIN"}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="mt-6 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors",
                    isActive
                      ? "bg-gold-400 text-forest-950 font-bold shadow-sm"
                      : "text-sage-200 hover:bg-forest-800 hover:text-ivory"
                  )}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Sidebar Actions */}
        <div className="pt-6 border-t border-forest-800 space-y-2">
          <Link
            href="/"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium text-sage-200 hover:bg-forest-800 hover:text-ivory transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-gold-400" />
              <span>Back to Storefront</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium text-red-300 hover:bg-red-950/40 hover:text-red-200 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

