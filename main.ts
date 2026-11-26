// The Painfully Honest Out-of-Office — entry writer.
//
// Writes the single-sentence LEAD entry to <OUTPUT_DIR>/entry.txt.
// Runs fully offline; no network calls, no randomness, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, verbatim from the teardown SPEC (178 characters, 1 sentence).
// Byte length is 180: the em dash is 3 bytes in UTF-8, so chars != bytes
// here — the gate counts characters (178), the tie-break counts bytes (180).
// Ketukan 1: liburan + pengakuan privat — jawab 41 email dari tempat tidur
// di pagi pertama libur. Ketukan 2 (punch, klausa terakhir): laptop dikunci
// di brankas hotel sampai tanggal 27 — artefak konkret + tanggal.
const LEAD =
  "Thank you for your email — I'm out until Friday, and honestly I spent my first morning off answering 41 emails from bed, so the laptop is locked in the hotel safe until the 27th.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Validation: gate is 1-200 characters, exactly one sentence.
if (LEAD.length < 1 || LEAD.length > 200) {
  throw new Error(`entry length ${LEAD.length} out of range 1-200`);
}
const periods = (LEAD.match(/\./g) ?? []).length;
if (periods !== 1 || !LEAD.endsWith(".")) {
  throw new Error(`entry must be exactly one sentence, found ${periods} periods`);
}
if (/[!?]/.test(LEAD)) {
  throw new Error("entry must contain no ! or ?");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, LEAD, "utf8");

// Read-back check: what landed on disk must be byte-identical to LEAD.
const written = readFileSync(entryPath, "utf8");
if (written !== LEAD) {
  throw new Error("read-back mismatch: entry.txt differs from LEAD");
}
console.log(`wrote ${entryPath} (${LEAD.length} chars)`);
