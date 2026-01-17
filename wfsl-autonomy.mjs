/**
 * WFSL Autonomy Runner — Edge Enforcement
 *
 * Offline autonomy harness for edge logic.
 * No Cloudflare account required for v1.
 */

import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const AUTONOMY_FILE = path.join(ROOT, "wfsl.autonomy.json");

function fail(message) {
  console.log(message);
  process.exit(1);
}

function run(command) {
  try {
    const output = execSync(command, { stdio: "pipe" }).toString();
    return { exitCode: 0, output };
  } catch (err) {
    return {
      exitCode: err.status ?? 1,
      output: err.stdout?.toString() || err.message
    };
  }
}

const autonomy = JSON.parse(fs.readFileSync(AUTONOMY_FILE, "utf8"));
const proof = autonomy.proofs[0];

console.log("WFSL Edge Enforcement Autonomy — START");

/* valid */
const valid = run("node edge-check.mjs --local");
if (valid.exitCode !== proof.expects.validRun.exitCode) {
  fail("AUTONOMY FAILED: valid run exit code mismatch");
}
if (!valid.output.includes("ENTITLED:")) {
  fail("AUTONOMY FAILED: valid output mismatch");
}
console.log("Autonomy check: valid run PASSED");

/* revoked */
const revoked = run("node edge-check.mjs --local --revoked");
if (revoked.exitCode !== proof.expects.revokedRun.exitCode) {
  fail("AUTONOMY FAILED: revoked run exit code mismatch");
}
if (!revoked.output.includes("NOT ENTITLED")) {
  fail("AUTONOMY FAILED: revoked output mismatch");
}
console.log("Autonomy check: revoked run PASSED");

console.log("WFSL Edge Enforcement Autonomy — COMPLETE");
