"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { COURSE } from "@/lib/course";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    router.push("/watch");
  }

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-14 sm:px-6">
        <div className="w-full rounded-2xl border border-stone-200 bg-white p-7 shadow-sm">
          <h1 className="text-2xl font-semibold text-stone-900">My Courses</h1>
          <p className="mt-1.5 text-sm text-stone-600">
            Enter the email address you used during enrollment to watch{" "}
            <strong className="text-stone-800">{COURSE.title}</strong>.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium text-stone-800">
                Registered Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-emerald-800 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Access My Course"}
            </button>
          </form>

          <p className="mt-6 border-t border-stone-100 pt-4 text-center text-xs text-stone-500">
            Haven&apos;t enrolled yet?{" "}
            <Link href="/checkout" className="font-medium text-emerald-800 hover:underline">
              Enroll for ₹{COURSE.priceInr}
            </Link>
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
