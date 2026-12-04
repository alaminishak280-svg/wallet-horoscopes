import { mkdirSync, writeFileSync } from "node:fs";

// Next week's horoscope for a crypto wallet, written for a tired degen:
// the coin you forgot quietly gains, the coin you bragged about quietly
// dies, and the wallet still insists the week balanced out.
const LINE =
  "Next week your wallet gains a coin you forgot buying, loses the one you bragged about, and calls that balance.";

if (LINE.includes("\n")) {
  throw new Error("horoscope must be a single line");
}
const words = LINE.split(/\s+/).filter(Boolean);
if (words.length > 20) {
  throw new Error(`horoscope is ${words.length} words, over the 20-word cap`);
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`horoscope is ${LINE.length} characters, outside the 1-140 range`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
