const encoder = new TextEncoder();

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Computes an HMAC-SHA256 hex digest using the Web Crypto API.
 * Compatible with Cloudflare Workers without Node-only crypto modules.
 */
export async function signHmacSha256(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return toHex(signature);
}

/**
 * Verifies an HMAC-SHA256 hex digest using constant-time comparison.
 */
export async function verifyHmacSha256(
  payload: string,
  secret: string,
  expectedHex: string,
): Promise<boolean> {
  const actualHex = await signHmacSha256(payload, secret);
  if (actualHex.length !== expectedHex.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < actualHex.length; i += 1) {
    diff |= actualHex.charCodeAt(i) ^ expectedHex.charCodeAt(i);
  }
  return diff === 0;
}
