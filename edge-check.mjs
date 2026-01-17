/**
 * WFSL Edge Enforcement — Signed Verdict Verification
 */

import fs from "fs";
import crypto from "crypto";
import path from "path";

const ROOT = process.cwd();
const VERDICT = path.join(ROOT, "verdict.json");
const PUB_KEY = path.join(ROOT, "signing.public.key");

function fail(msg) {
  console.log("NOT ENTITLED:", msg);
  process.exit(1);
}

function ok(msg) {
  console.log("ENTITLED:", msg);
  process.exit(0);
}

if (!fs.existsSync(VERDICT)) {
  fail("verdict missing");
}

if (!fs.existsSync(PUB_KEY)) {
  fail("public key missing");
}

const verdict = JSON.parse(fs.readFileSync(VERDICT, "utf8"));

if (!verdict.hash || !verdict.signature) {
  fail("verdict not signed");
}

const pub = crypto.createPublicKey(fs.readFileSync(PUB_KEY));

const valid = crypto.verify(
  null,
  Buffer.from(verdict.hash, "utf8"),
  pub,
  Buffer.from(verdict.signature, "base64")
);

if (!valid) {
  fail("signature invalid");
}

if (verdict.decision !== "ALLOW") {
  fail("decision denied");
}

ok("signature valid and decision ALLOW");
