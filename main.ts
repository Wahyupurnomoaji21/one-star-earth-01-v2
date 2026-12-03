// One-Star Earth: An Alien's Verdict — v2
//
// A disappointed alien tourist files a one-star review of Earth.
// This time the grievance is the planet itself, not a hotel: the
// famous Blue Planet's blue part cannot be drunk, its green part
// is burning, and its cleverest inhabitants spend their time
// arguing about it online. Forty light-years of travel, and the
// trip's payoff turns out to be a comment section.
//
// The program writes exactly that review to entry.txt inside the
// output directory make.fun hands it: two sentences, 193
// characters, no trailing newline, so the sealed gate sees a
// valid 1-to-250 character entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MIN = 1;
const GATE_MAX = 250;

const VERDICT =
  "They call it the Blue Planet, but the blue part is undrinkable, the green part is on fire, and the clever part is arguing about it online. One star; I flew 40 light-years for a comment section.";

function checkGate(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `review must be ${GATE_MIN}-${GATE_MAX} characters, got ${text.length}`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("review must not start or end with whitespace");
  }
  if (text.endsWith("\n")) {
    throw new Error("review must not end with a trailing newline");
  }
}

function outputDir(): string {
  const handed = process.env.MAKEFUN_OUTPUT_DIR;
  if (handed !== undefined && handed !== "") {
    return resolve(handed);
  }
  const here = fileURLToPath(new URL(".", import.meta.url));
  return join(here, "output");
}

checkGate(VERDICT);
const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), VERDICT, "utf8");
