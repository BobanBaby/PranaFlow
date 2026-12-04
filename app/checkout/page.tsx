"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { COURSE } from "@/lib/course";
import { SiteHeader } from "../components/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";

export default function CheckoutPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !mobile.trim()) {
      setError("Please fill in your name, email address, and mobile number.");
      return;
    }

    setSubmitting(true);
    const params = new URLSearchParams({
      name: name.trim(),
      email: email.trim(),
    });
    router.push(`/confirmation?${params.toString()}`);
  }

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <SiteHeader />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-8">
          <Link href="/" className="text-xs font-medium text-emerald-800 hover:underline">
            ← Back to course details
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            Complete Your Enrollment
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Enter your details below to unlock {COURSE.accessDays}-day access to {COURSE.title}.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="order-2 space-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm md:order-1 md:col-span-7"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-stone-800">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="e.g. Priya Menon"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-800">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
              />
              <p className="mt-1 text-xs text-stone-500">
                Your confirmation and course access link will be sent here.
              </p>
            </div>

            <div>
              <label htmlFor="mobile" className="block text-sm font-medium text-stone-800">
                Mobile Number
              </label>
              <input
                id="mobile"
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-emerald-800 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:opacity-60"
            >
              {submitting ? "Processing..." : `Pay ₹${COURSE.priceInr} & Get Instant Access`}
            </button>

            <p className="text-center text-xs text-stone-500">
              Supports UPI (GPay, PhonePe, Paytm), Credit/Debit Cards &amp; Netbanking
            </p>
          </form>

          <aside className="order-1 md:order-2 md:col-span-5">
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
                Order Summary
              </h2>
              <div className="mt-4 border-b border-stone-100 pb-4">
                <p className="text-base font-semibold text-stone-900">{COURSE.title}</p>
                <p className="mt-1 text-xs text-stone-600">
                  {COURSE.duration} guided video · {COURSE.level}
                </p>
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-stone-600">Access Validity</dt>
                  <dd className="font-medium text-stone-900">{COURSE.accessDays} Days</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-stone-600">Course Fee</dt>
                  <dd className="font-medium text-stone-900">₹{COURSE.priceInr}</dd>
                </div>
                <div className="flex justify-between border-t border-stone-100 pt-3 text-base font-semibold text-stone-900">
                  <dt>Total</dt>
                  <dd>₹{COURSE.priceInr}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
