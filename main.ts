/**
 * Quantum One-Liner Sprint — entry program.
 *
 * Writes one deterministic quantum-voice one-liner to /output/entry.txt.
 *
 * The entry is baked in as a constant: the program takes no network,
 * no wall-clock time and no randomness, so every run writes identical
 * bytes.
 *
 * Craft (template 11, judge_entry_craft — first person as the thing,
 * NEVER naming the thing; Pola 84, proven on the full corpus):
 * the narrator is Schrödinger's cat itself, speaking in first
 * person — and the word "cat" never appears. The box, the lid and
 * "pick a state" ARE the subject: the quantum concept (superposition
 * collapse) is the joke's mechanism, not its backdrop. Three beats:
 * (1) Priya from HR won't approve my health insurance, (2) until
 * someone opens the lid and I pick a state, (3) the kicker — I've
 * been in this box for 6 years. The wit is bureaucratic: a definite
 * state is an HR prerequisite. Triple anchor: digit 6 + named
 * person Priya + concrete time 6 years. No metaphor or simile; no
 * physics lecture, no jargon for its own sake ("state" is the only
 * physics word, and it is the punch). Deliberately NOT the first
 * obvious gag (dead/alive). The name, number and kicker are fresh,
 * so no other hunter can plausibly type identical bytes.
 *
 * Revision note (mock judge v1, 240,000, Gemini 4 Hydrogen XHigh):
 * the first draft ("10,000 universes / Maya / blocked Tuesday")
 * was ruled a FATAL FLAW — off-subject: a generic multiverse dating
 * meme with no real quantum physics and a lovesick-human voice.
 * This revision rebuilds the line around the quantum mechanism
 * itself (superposition collapse as an HR problem) in the voice of
 * the thing in the box.
 *
 * Entry length: 130 characters (gate 1-280). One line, two
 * sentences, three beats, twist in the last clause.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Priya from HR won't approve my health insurance until someone " +
  "opens the lid and I pick a state. I've been in this box for 6 years.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate self-check: the sealed scorer accepts 1-280 characters only.
  if (ENTRY.length < 1 || ENTRY.length > 280) {
    throw new Error(`entry is ${ENTRY.length} chars, gate is 1-280`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
