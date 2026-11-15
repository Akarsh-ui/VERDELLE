"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Sprout, Lock, Mail, ArrowRight, AlertCircle, Sparkles } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/garden";
  const errorParam = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(
    errorParam === "CredentialsSignin" ? "Invalid email or password." : ""
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: email.trim(),
        password,
      });

      if (res?.error) {
        setErrorMessage(res.error);
        setIsLoading(false);
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch {
      setErrorMessage("An unexpected authentication error occurred.");
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (roleEmail: string) => {
    setEmail(roleEmail);
    setPassword("Verdelle@2025");
  };

  return (
    <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-sage-200/80 shadow-xl">
      {/* Brand Header */}
      <div className="text-center">
        <div className="w-12 h-12 rounded-full bg-forest-900 text-ivory flex items-center justify-center mx-auto shadow-md">
          <Sprout className="w-6 h-6 text-sage-300" />
        </div>
        <h2 className="mt-4 font-serif text-3xl font-bold tracking-tight text-forest-950">
          Welcome to VERDÉLLE
        </h2>
        <p className="mt-1 text-xs text-muted-foreground italic">
          Where Nature Meets Living
        </p>
      </div>

      {/* Demo Fast Login Buttons */}
      <div className="p-4 rounded-2xl bg-forest-50/80 border border-sage-200/80 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-forest-950">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span>Demo Quick-Fill Accounts:</span>
          </span>
          <span className="text-[10px] text-muted-foreground font-normal">Password: Verdelle@2025</span>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleQuickLogin("admin@verdelle.botanical")}
            className="py-1.5 px-2 rounded-lg bg-forest-900 text-ivory text-[11px] font-semibold hover:bg-forest-800 transition-colors text-center"
          >
            Admin Demo
          </button>
          <button
            type="button"
            onClick={() => handleQuickLogin("staff@verdelle.botanical")}
            className="py-1.5 px-2 rounded-lg bg-forest-700 text-ivory text-[11px] font-semibold hover:bg-forest-600 transition-colors text-center"
          >
            Staff Demo
          </button>
          <button
            type="button"
            onClick={() => handleQuickLogin("customer@verdelle.botanical")}
            className="py-1.5 px-2 rounded-lg bg-sage-200 text-forest-950 text-[11px] font-semibold hover:bg-sage-300 transition-colors text-center"
          >
            Customer
          </button>
        </div>
      </div>

      {/* Error message */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2.5 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form */}
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-xs font-bold text-forest-950 uppercase tracking-wider mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@verdelle.botanical"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-xs font-bold text-forest-950 uppercase tracking-wider">
              Password
            </label>
            <span className="text-[11px] text-muted-foreground">Demo: Verdelle@2025</span>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sage-200 text-xs text-charcoal bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-forest-800"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-3.5 px-4 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800 transition-colors shadow-md flex items-center justify-center gap-2 group disabled:opacity-60"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 animate-spin text-gold-400" />
              <span>Entering Sanctuary...</span>
            </span>
          ) : (
            <>
              <span>Sign In to Verdélle</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      {/* Footer Link */}
      <div className="text-center pt-4 border-t border-sage-100">
        <p className="text-xs text-muted-foreground">
          Don&apos;t have an account yet?{" "}
          <Link href="/register" className="font-semibold text-forest-900 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-ivory">
      <Suspense
        fallback={
          <div className="max-w-md w-full p-12 bg-white rounded-3xl border border-sage-200 text-center">
            <Sparkles className="w-6 h-6 text-gold-500 animate-spin mx-auto mb-2" />
            <span className="text-xs text-muted-foreground">Loading login portal...</span>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
