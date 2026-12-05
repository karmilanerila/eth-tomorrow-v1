// ETH Tomorrow: Sharpest Price Call Wins $3 (make.fun)
// Entry program: writes one short ETH forecast — one price call, one
// sentence with thesis and invalidation — to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Stdlib only, deterministic, no network.
import { chmodSync, closeSync, mkdirSync, openSync, readFileSync, writeSync } from "node:fs";
import { join } from "node:path";

// Live facts behind this call (checked 23:26 WIB Sat 5 Dec 2026):
// ETH spot $1,292.73, -17.1% in 24h, 24h range $1,253.92-$1,560.87;
// $2.03B of longs flushed in one hour; RSI 17.9; lower Bollinger $1,459.30.
// Angle chosen from a pool of 18 candidates by Strict Judge scoring
// (hook / specificity / mechanism / invalidation / tightness) and a
// head-to-head pairwise round: the Bollinger-reclaim bounce stacks
// three independent supports (RSI extreme + flush exhaustion + thin
// Sunday book) behind one clear view with a checkable invalidation.
const ENTRY =
  "ETH $1,460 tomorrow: RSI 17.9 and a $2.03B long flush in one hour exhausted forced sellers, so Sunday's thin book lets short-covering reclaim the $1,459 lower Bollinger band; wrong below $1,254.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  if (ENTRY.length < 1 || ENTRY.length > 600) {
    throw new Error(`entry length ${ENTRY.length} outside the 1-600 gate`);
  }
  if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
  // One sentence: exactly one terminal period, at the end, and no
  // period followed by a space inside (decimals like $2.03B are fine).
  if (!ENTRY.endsWith(".") || ENTRY.slice(0, -1).includes(". ")) {
    throw new Error("entry must be exactly one sentence");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const fd = openSync(target, "w", 0o644);
  try {
    writeSync(fd, ENTRY, 0, "utf8");
  } finally {
    closeSync(fd);
  }
  chmodSync(target, 0o644);
  // Read back and confirm the file holds exactly the intended bytes.
  const written = readFileSync(target, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the intended entry");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("entry.txt byte length mismatch");
  }
}

main();
