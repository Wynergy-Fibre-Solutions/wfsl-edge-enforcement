/**
 * WFSL Autonomy Runner — Edge Signature Verification
 */

import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const VERDICT_SRC = path.resolve(ROOT, "..", "wfsl-control-plane-v2", "verdict.json");
const VERDICT_DST = path.join(ROOT, "verdict.json");

function fail(msg) {
  console.log(msg);
  process.exit(1);
}

/* Prepare verdict */
if (!fs.existsSync(VERDICT_SRC)) {
  fail("AUTONOMY FAILED: source verdict missing");
}

fs.copyFileSync(VERDICT_SRC, VERDICT_DST);

console.log("WFSL Edge Enforcement Autonomy — START");

try {
  const out = execSync("node edge-check.mjs", { stdio: "pipe" }).toString();
  if (!out.includes("ENTITLED")) {
    fail("AUTONOMY FAILED: entitlement not granted");
  }
} catch (err) {
  fail("AUTONOMY FAILED: edge check failed");
}

console.log("Autonomy check: signed verdict accepted PASSED");
console.log("WFSL Edge Enforcement Autonomy — COMPLETE");
