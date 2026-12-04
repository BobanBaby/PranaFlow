"use client";

import { useState } from "react";

interface PocResult {
  ok: boolean;
  orderId?: string;
  paymentId?: string;
  signaturePreview?: string;
  verified?: boolean;
  usedLiveSecret?: boolean;
  error?: string;
}

export function PocChecker() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PocResult | null>(null);

  async function runCheck() {
    setLoading(true);
    try {
      const res = await fetch("/api/poc-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: "order_yoga_poc_001",
          paymentId: "pay_yoga_poc_001",
        }),
      });
      const data = (await res.json()) as PocResult;
      setResult(data);
    } catch (err) {
      setResult({
        ok: false,
        error: err instanceof Error ? err.message : "Request failed",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-stone-900">
            Stage 1 Compatibility Check (Workers API + Web Crypto)
          </h2>
          <p className="text-sm text-stone-600">
            Tests Next.js App Router API route &amp; HMAC-SHA256 signing used for Razorpay &amp; Bunny Stream.
          </p>
        </div>
        <button
          type="button"
          onClick={runCheck}
          disabled={loading}
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-800 disabled:opacity-60"
        >
          {loading ? "Running..." : "Run PoC Check"}
        </button>
      </div>

      {result && (
        <pre className="mt-4 overflow-x-auto rounded-lg bg-stone-900 p-4 text-xs text-emerald-300">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
