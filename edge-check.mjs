/**
 * WFSL Edge Enforcement — v1
 *
 * Simulated edge worker logic.
 * Enforces ENTITLED / NOT ENTITLED deterministically.
 */

import crypto from "crypto";

const args = process.argv.slice(2);
const isLocal = args.includes("--local");
const isRevoked = args.includes("--revoked");

if (!isLocal) {
  console.log("EDGE FAILED: non-local execution not allowed in v1");
  process.exit(1);
}

if (isRevoked) {
  console.log("NOT ENTITLED");
  process.exit(1);
}

/* deterministic edge token */
const payload = JSON.stringify({
  subject: "edge-test",
  scope: "wfsl-core",
  issuedAt: "2026-01-17T15:50:00Z"
});

const hash = crypto.createHash("sha256").update(payload).digest("hex");

console.log(`ENTITLED:${hash}`);
process.exit(0);
