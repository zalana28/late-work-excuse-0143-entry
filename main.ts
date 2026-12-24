// The Funniest One-Line Excuse for Being Late to Work
// Bounty: u-anhtan7d123-the-funniest-one-line-excuse-for-being-873eee35
//
// Candidate directions considered:
// 1. Elevator courtesy trap — "I held the elevator for everyone on my
//    floor, then rode it alone like a man who'd learned nothing."
//    Funny and self-deprecating, but the lateness cause is thin: holding
//    a lift costs seconds, so the excuse doesn't quite earn the delay.
// 2. Coffee-machine password reset — the office machine recognises the
//    speaker, demands a password reset, and they "respect the process".
//    Workplace-specific, but the joke needs the machine to be smart in a
//    way most offices don't have, so it lands as invented tech.
// 3. Badge-vs-face security check (WINNER) — security believes the badge
//    but not the face. Wins because it is instantly visual, happens at
//    the actual threshold of work, blames nobody in the room, and the
//    final twist ("three people who don't") flips the proof burden onto
//    people with even less claim to be there. Speakable in one breath.
//
// Edit pass 1: cut "Sorry I'm late because" to "Sorry I'm late:" — the
// colon sets up the punchline faster and sounds like speech, not prose.
// Edit pass 2: changed "prove I work here to security" to "prove I work
// here to three people who don't" — a specific number plus the reversal
// is funnier than naming the guard again, and it tightens the rhythm
// into three beats: badge / face / three people who don't.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry I'm late: security believed my badge, just not my face, so I had to prove I work here to three people who don't.";
const MAX_CHARS = 160;

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(`entry is ${LINE.length} chars, cap is ${MAX_CHARS}`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${LINE.length} chars, cap ${MAX_CHARS}) -> ${outputPath}`);
