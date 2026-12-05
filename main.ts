// Bitcoin Closing Price on 7 December — make.fun entry.
// A small deterministic program: writes one exact Bitcoin price call
// plus one sentence of concrete reasoning to /output/entry.txt.
// No network, no randomness, no dependencies.
//
// The call (193 chars, gate 1–240): $44,200. One price, one sentence.
// The reasoning names checkable levels a trader can verify — the
// $42,000 flash-crash wick as support, the $44,000 pivot cleared by a
// short-covering bounce, the $45,365 prior close as the cap — and the
// number follows from that mechanism: bounce, but not far enough to
// reclaim the prior close. Live context: BTC ~$44,360 after the
// 5 December crash, so the call sits just under the last print.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$44,200 — the $42,000 flash-crash wick holds as support, a short-covering bounce clears the $44,000 pivot but stalls below the $45,365 prior close, so Binance's 7 December close prints $44,200.";

// Validation guard: one line, 1–240 chars — the gate rejects anything
// outside that range. Exactly one sentence of reasoning, one price
// call, no hedged language.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(
    `ENTRY must be 1–240 chars, got ${ENTRY.length} chars.`,
  );
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace.");
}
if (!ENTRY.startsWith("$44,200")) {
  throw new Error("ENTRY must open with the exact price call $44,200.");
}
if ((ENTRY.match(/\./g) || []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("ENTRY must be exactly one sentence.");
}
for (const word of ["Binance", "7 December", "support", "pivot"]) {
  if (!ENTRY.includes(word)) {
    throw new Error(`ENTRY must name ${word}.`);
  }
}
if (/\b(roughly|around|about|maybe|perhaps)\b/i.test(ENTRY)) {
  throw new Error("ENTRY must not hedge the price call.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
