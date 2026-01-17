/**
 * WFSL Edge Enforcement — Cloudflare Worker
 * Signed Verdict Verification (Ed25519)
 */

import crypto from "crypto";

export default {
  async fetch(request, env) {
    try {
      const verdict = await request.json();

      if (!verdict.hash || !verdict.signature) {
        return new Response("NOT ENTITLED: unsigned verdict", { status: 403 });
      }

      const pubKey = crypto.createPublicKey(env.WFSL_PUBLIC_KEY);

      const valid = crypto.verify(
        null,
        Buffer.from(verdict.hash, "utf8"),
        pubKey,
        Buffer.from(verdict.signature, "base64")
      );

      if (!valid) {
        return new Response("NOT ENTITLED: invalid signature", { status: 403 });
      }

      if (verdict.decision !== "ALLOW") {
        return new Response("NOT ENTITLED: decision denied", { status: 403 });
      }

      return new Response("ENTITLED", { status: 200 });
    } catch {
      return new Response("NOT ENTITLED: malformed request", { status: 400 });
    }
  }
};
