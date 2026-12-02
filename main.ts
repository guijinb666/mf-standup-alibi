import { mkdirSync, writeFileSync } from "node:fs";
// The alarm clock unionised: it filed for overtime and won't ring until HR
// approves its raise — so the one device whose whole job is waking me up
// went on strike, and the excuse lands in a single breath.
const LINE = "I missed standup because my alarm clock filed for overtime and refused to ring until HR approves its raise.";
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) { throw new Error(`Entry must be 1-180 non-blank characters, got ${LINE.length}`); }
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
