// One Line to Your Boss You'd Never Send
//
// Candidate lines weighed against the judge criteria, in order:
// (1) actually a line to a boss about a boss moment,
// (2) humour lands in one read,
// (3) specificity beats generic work jokes — exact moment named,
// (4) relatability.
//
// A. "When you said 'we're a family here' right before denying my one
//    sick day, I finally understood: I'm the relative you only call
//    when you need help moving."
//    Strong turn, but "we're a family" is a well-worn setup; the sick
//    day saves it, yet it risks reading as a stock line in pairwise.
//
// B. "You called a 7 a.m. 'optional' meeting, took attendance, then
//    asked why morale is low — that's not leadership, that's a hostage
//    situation with an agenda."
//    Very specific and visual; "hostage situation with an agenda" is a
//    clean punch. Slightly narrower: not everyone has had the 7 a.m.
//    optional-but-tracked meeting.
//
// C. "You moved my deadline from Friday to Tuesday and then asked on
//    Monday why I was suddenly behind — I didn't lose those three
//    days, you spent them for me."
//    Names an exact, universally recognised boss moment (the silently
//    compressed deadline followed by surprise at the delay). The punch
//    reframes the missing days as something the boss spent, which is
//    the accusation you'd never actually send. Most relatable of the
//    four, and the specificity is in the weekday arithmetic.
//
// D. "You approved my holiday, then booked me into three meetings
//    during it labelled 'just listen in' — if I'm on mute in a beach
//    towel, that's your calendar invite talking."
//    Funny image, but longer, and the punch needs a beat to parse;
//    one-read humour is weaker than C.
//
// Pick: C. It is unambiguously addressed to a boss, the moment is
// concrete (Friday -> Tuesday -> Monday standup surprise), it avoids
// the brief's own examples, and almost anyone who has had a manager
// has lived some version of it.
//
// Revision pass: sharpened C in three ways. (a) "in Monday's standup"
// replaces the vague "on Monday" so the exact boss moment is named.
// (b) Quoting the boss's own words — 'suddenly behind' — makes the
// accusation land as a reply to something actually said. (c) A direct
// "boss," before the punch turns the closer into the thing you'd
// never send, and dropping "my"/"those" keeps it inside one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const line =
  "You moved the deadline from Friday to Tuesday, then asked in Monday's standup why I'm 'suddenly behind' — I didn't lose three days, boss, you spent them for me.";

// Gate: UTF-8, 1-200 characters, not only whitespace.
// Count code points (not UTF-16 units) so the em dash counts as one.
const charCount = [...line].length;
const wordCount = line.trim().split(/\s+/).filter(Boolean).length;

if (charCount < 1 || charCount > 200) {
  throw new Error(`entry.txt gate failed: ${charCount} chars (must be 1-200)`);
}
if (line.trim().length === 0) {
  throw new Error("entry.txt gate failed: line is only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry.txt gate failed: line must be a single line");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line + "\n", "utf8");

console.log(`Wrote ${OUTPUT_PATH}`);
console.log(`Chars: ${charCount} | Words: ${wordCount}`);
console.log(line);
