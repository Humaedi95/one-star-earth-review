// One-Star Reviews of Planet Earth — entry by A HUMAEDI.
// Writes a single original one-star review of Planet Earth to entry.txt.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. Gorgeous views, but the weather cancels plans daily, gravity never lets go, and the landlord hasn't answered in 4.5 billion years.";

if (REVIEW.includes("\n") || REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(`Review must be a single line of 1–159 chars, got ${REVIEW.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW + "\n", "utf8");
console.log(`Wrote ${REVIEW.length} chars to ${join(outDir, "entry.txt")}`);
