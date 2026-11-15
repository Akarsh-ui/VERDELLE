"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Heart,
  Search,
  User,
  Menu,
  X,
  Sparkles,
  Sprout,
  Compass,
  BookOpen,
  LogOut,
  ShieldCheck,
  Package,
} from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const cartTotalItems = useCartStore((state) => state.getTotalItems());
  const openCart = useCartStore((state) => state.openCart);
  const wishlistItems = useWishlistStore((state) => state.items);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setSearchModalOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchModalOpen(false);
      setSearchQuery("");
    }
  };

  const navLinks = [
    { name: "Shop All", href: "/shop" },
    { name: "Categories", href: "/categories" },
    { name: "Plant Finder", href: "/plant-finder", badge: "Smart AI" },
    { name: "Care Ecosystem", href: "/care" },
    { name: "My Garden", href: "/garden" },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          isScrolled
            ? "bg-[#F7F5ED]/95 backdrop-blur-md shadow-sm border-b border-[#A7B99A]/20 py-3"
            : "bg-[#F7F5ED] border-b border-[#A7B99A]/15 py-4"
        )}
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Mobile Menu Toggle & Brand */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-forest-900 hover:text-forest-700 focus:outline-none"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>

              <Link href="/" className="group flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-forest-900 flex items-center justify-center text-ivory shadow-sm group-hover:bg-forest-700 transition-colors">
                  <Sprout className="w-4 h-4 text-sage-300" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold tracking-wider text-forest-900 group-hover:text-forest-700 transition-colors">
                    VERDÉLLE
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground -mt-1 font-medium">
                    Botanical Living
                  </span>
                </div>
              </Link>
            </div>

            {/* Middle: Desktop Nav Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "text-sm font-medium tracking-wide transition-colors relative py-1 hover:text-forest-700",
                      isActive ? "text-forest-900 font-semibold" : "text-charcoal-700"
                    )}
                  >
                    {link.name}
                    {link.badge && (
                      <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-semibold bg-gold-400/20 text-gold-700 rounded-full border border-gold-300/40">
                        {link.badge}
                      </span>
                    )}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest-800"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Actions (Search, Wishlist, Cart, Profile) */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Search Button */}
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="p-2 text-forest-900 hover:text-forest-700 hover:bg-sage-100/50 rounded-full transition-colors"
                aria-label="Search catalog"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Wishlist Button */}
              <Link
                href="/wishlist"
                className="relative p-2 text-forest-900 hover:text-forest-700 hover:bg-sage-100/50 rounded-full transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {mounted && wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-forest-950 shadow-sm">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Cart Button */}
              <button
                type="button"
                onClick={openCart}
                className="relative p-2 text-forest-900 hover:text-forest-700 hover:bg-sage-100/50 rounded-full transition-colors"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {mounted && cartTotalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-forest-900 text-[10px] font-bold text-ivory shadow-sm">
                    {cartTotalItems}
                  </span>
                )}
              </button>

              {/* User Account / Profile */}
              <div className="relative">
                {session?.user ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className="flex items-center gap-2 p-1.5 rounded-full hover:bg-sage-100/50 text-forest-900 transition-colors"
                      aria-label="Account menu"
                    >
                      <div className="w-8 h-8 rounded-full bg-forest-800 text-ivory flex items-center justify-center text-xs font-semibold">
                        {session.user.name ? session.user.name.charAt(0).toUpperCase() : "U"}
                      </div>
                    </button>

                    <AnimatePresence>
                      {userDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-56 rounded-xl bg-white shadow-xl border border-sage-200/60 py-2 z-50 overflow-hidden"
                        >
                          <div className="px-4 py-2 border-b border-sage-100">
                            <p className="text-xs text-muted-foreground">Signed in as</p>
                            <p className="text-sm font-semibold text-charcoal truncate">
                              {session.user.name || session.user.email}
                            </p>
                            {/* @ts-expect-error role is on custom user */}
                            {session.user.role && (
                              <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-medium bg-forest-50 text-forest-800 rounded">
                                {/* @ts-expect-error role is on custom user */}
                                {session.user.role}
                              </span>
                            )}
                          </div>

                          <div className="py-1">
                            <Link
                              href="/garden"
                              className="flex items-center gap-2.5 px-4 py-2 text-sm text-charcoal-700 hover:bg-sage-50 hover:text-forest-900"
                            >
                              <Sprout className="w-4 h-4 text-forest-700" />
                              My Verdélle Garden
                            </Link>
                            <Link
                              href="/orders"
                              className="flex items-center gap-2.5 px-4 py-2 text-sm text-charcoal-700 hover:bg-sage-50 hover:text-forest-900"
                            >
                              <Package className="w-4 h-4 text-forest-700" />
                              My Orders & Tracking
                            </Link>
                            <Link
                              href="/plant-finder"
                              className="flex items-center gap-2.5 px-4 py-2 text-sm text-charcoal-700 hover:bg-sage-50 hover:text-forest-900"
                            >
                              <Sparkles className="w-4 h-4 text-gold-500" />
                              Smart Plant Finder
                            </Link>

                            {/* Staff / Admin Dashboard Link */}
                            {/* @ts-expect-error role is on user session */}
                            {(session.user.role === "ADMIN" || session.user.role === "STAFF") && (
                              <Link
                                href="/admin"
                                className="flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-forest-900 bg-forest-50/70 hover:bg-forest-100/70"
                              >
                                <ShieldCheck className="w-4 h-4 text-forest-800" />
                                Admin Dashboard
                              </Link>
                            )}
                          </div>

                          <div className="border-t border-sage-100 pt-1">
                            <button
                              type="button"
                              onClick={() => signOut({ callbackUrl: "/" })}
                              className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
                            >
                              <LogOut className="w-4 h-4" />
                              Sign Out
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-forest-900/30 text-xs font-medium text-forest-900 hover:bg-forest-900 hover:text-ivory transition-all shadow-sm"
                  >
                    <User className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Sign In</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Search Modal */}
      <AnimatePresence>
        {searchModalOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-charcoal-950/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-sage-200 overflow-hidden p-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-sage-100">
                <span className="font-serif text-lg font-bold text-forest-900">
                  Search Botanical Catalog
                </span>
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(false)}
                  className="p-1 rounded-full text-muted-foreground hover:text-charcoal hover:bg-sage-100/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSearchSubmit} className="mt-4">
                <div className="relative">
                  <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, botanical species, air-purifying, pet-safe..."
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-sage-200 focus:outline-none focus:ring-2 focus:ring-forest-800 text-charcoal bg-ivory/50 text-sm"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="absolute right-2.5 top-2 px-4 py-1.5 rounded-lg bg-forest-900 text-ivory text-xs font-medium hover:bg-forest-800"
                  >
                    Find
                  </button>
                </div>
              </form>

              <div className="mt-4 pt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-charcoal-700">Trending:</span>
                {["Monstera", "Fiddle Leaf", "Pet Friendly", "Low Light", "Air Purifying", "Snake Plant"].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        router.push(`/shop?q=${encodeURIComponent(term)}`);
                        setSearchModalOpen(false);
                      }}
                      className="px-2.5 py-1 rounded-full bg-sage-50 hover:bg-sage-100 text-forest-900 border border-sage-200/50 transition-colors"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-charcoal-950/50 backdrop-blur-xs"
            />

            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed inset-y-0 left-0 w-full max-w-xs bg-ivory shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-sage-200/60">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-forest-900 flex items-center justify-center text-ivory">
                      <Sprout className="w-4 h-4 text-sage-300" />
                    </div>
                    <span className="font-serif text-xl font-bold tracking-wide text-forest-900">
                      VERDÉLLE
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-full text-charcoal-600 hover:text-charcoal hover:bg-sage-100"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="py-6 flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-base font-medium text-forest-900 hover:text-forest-700 flex items-center justify-between py-1"
                    >
                      <span>{link.name}</span>
                      {link.badge && (
                        <span className="px-2 py-0.5 text-[10px] font-semibold bg-gold-400/20 text-gold-700 rounded-full">
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  ))}

                  <div className="border-t border-sage-200/60 pt-4 space-y-3">
                    <Link
                      href="/wishlist"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 text-sm font-medium text-charcoal hover:text-forest-900"
                    >
                      <Heart className="w-4 h-4 text-forest-800" />
                      Saved Wishlist ({mounted ? wishlistItems.length : 0})
                    </Link>
                    <Link
                      href="/orders"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 text-sm font-medium text-charcoal hover:text-forest-900"
                    >
                      <Package className="w-4 h-4 text-forest-800" />
                      Order Tracking
                    </Link>
                    {/* @ts-expect-error role on session */}
                    {(session?.user?.role === "ADMIN" || session?.user?.role === "STAFF") && (
                      <Link
                        href="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 text-sm font-bold text-forest-900 bg-forest-100/60 p-2 rounded-lg"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        Admin Dashboard
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-sage-200/60 pt-4">
                {session?.user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="w-full py-2.5 px-4 rounded-xl border border-red-200 text-red-600 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 px-4 rounded-xl bg-forest-900 text-ivory text-sm font-semibold flex items-center justify-center gap-2 hover:bg-forest-800"
                  >
                    <User className="w-4 h-4" />
                    Sign In to Verdélle
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

