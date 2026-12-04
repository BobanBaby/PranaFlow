import { NextResponse } from "next/server";
import { signHmacSha256, verifyHmacSha256 } from "@/lib/crypto";

function getEnvReadiness() {
  return {
    supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    razorpay: Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET),
    bunnyStream: Boolean(process.env.BUNNY_STREAM_LIBRARY_ID && process.env.BUNNY_STREAM_TOKEN_KEY),
    resend: Boolean(process.env.RESEND_API_KEY),
  };
}

export async function GET() {
  const samplePayload = "order_poc_123|pay_poc_456";
  const sampleSecret = "stage1_poc_secret";
  const signature = await signHmacSha256(samplePayload, sampleSecret);
  const verified = await verifyHmacSha256(samplePayload, sampleSecret, signature);

  return NextResponse.json({
    ok: verified,
    stage: 1,
    runtime: "vinext / Cloudflare Workers",
    checks: {
      webCryptoHmacSha256: verified,
      fetchAvailable: typeof fetch === "function",
      timestamp: new Date().toISOString(),
    },
    integrationsConfigured: getEnvReadiness(),
  });
}

export async function POST(request: Request) {
  let body: { orderId?: string; paymentId?: string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const orderId = body.orderId?.trim() || "order_test_001";
  const paymentId = body.paymentId?.trim() || "pay_test_001";
  const payload = `${orderId}|${paymentId}`;
  const secret = process.env.RAZORPAY_KEY_SECRET || "stage1_poc_secret";

  const signature = await signHmacSha256(payload, secret);
  const verified = await verifyHmacSha256(payload, secret, signature);

  return NextResponse.json({
    ok: verified,
    orderId,
    paymentId,
    signaturePreview: `${signature.slice(0, 16)}...`,
    verified,
    usedLiveSecret: Boolean(process.env.RAZORPAY_KEY_SECRET),
  });
}
