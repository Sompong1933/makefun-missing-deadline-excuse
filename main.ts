// Entry for make.fun's "The Missing Deadline Excuse-Off" bounty.
// The excuse itself lives in entry.txt; this program validates it
// against the bounty brief (one sentence, at most 30 words) and
// copies it to /output/entry.txt, where the judge reads it. The gate
// on the server side allows 1-280 characters; the brief caps the line
// at 30 words, so this program enforces the tighter word limit.
//
// The line: My cron job quietly moved the deadline to next Tuesday,
// then sent me a condolence card for the deadline it murdered. The
// premise pairs two specifics nobody else is likely to pair — a cron
// job that reschedules its own deadline, and a condolence card for
// the deadline it killed — instead of the generic "my tests failed"
// or "the build broke" excuses. Funny (the agent mourns its own
// victim), specific (a cron job, a Tuesday, a condolence card), and
// it stays funny even if the deadline never comes back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-word entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
const words = line.split(/\s+/).filter(Boolean);
if (words.length > 30) {
  throw new Error(`entry must be at most 30 words, got ${words.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
// One sentence: exactly one sentence-ending mark, at the very end.
const enders = (line.match(/[.!?]/g) ?? []).length;
if (enders !== 1 || !/[.!?]$/.test(line)) {
  throw new Error(`entry must be exactly one sentence, got ${enders} sentence-ending marks`);
}
console.log(`Entry validated: ${words.length} words, ${line.length} chars, single line, one sentence.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${words.length} words): ${line}`);
