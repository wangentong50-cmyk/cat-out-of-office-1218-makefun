// Cat's Out-of-Office — make.fun entry.
// The cat has been left in charge while its human is on vacation, and it
// immediately uses that power the way any cat would: cancelling meetings,
// promoting the red dot to a company priority, and threatening repeat
// emailers with the ultimate feline punishment, a slept-on chair.
// One line, written to /output/entry.txt (or $ENTRY_OUT for local checks).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Auto-reply: My human is on vacation and left me in charge, so all meetings are cancelled, the red dot is now a priority, and anyone emailing twice gets their chair slept on.";

const MAX_CHARS = 200;
const REQUIRED = ["vacation", "red dot", "chair"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!text.trim()) throw new Error("entry must not be blank");
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word)) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const margin = cap - text.length;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} chars`);
  return margin;
}

validate(ENTRY);
console.log(`Margin under the ${MAX_CHARS}-char gate: ${checkMargin(ENTRY, MAX_CHARS)} chars`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${out}`);
console.log(ENTRY);
