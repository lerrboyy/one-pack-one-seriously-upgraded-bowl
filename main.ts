// One Pack, One Seriously Upgraded Bowl
// Writes the complete upgraded-instant-noodles recipe for ONE pack to /output/entry.txt.
// The text is the whole entry: exact amounts for the broth boost, protein, vegetables,
// egg and toppings, timed steps, two variations and three tips.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const ENTRY =
  "UPGRADED INSTANT NOODLES — one pack, chicken flavour. " +
  "Broth: 500ml water, the seasoning sachet, 1 tsp soy sauce, 1 tsp sesame oil, " +
  "1/2 tsp chilli flakes, 1 crushed garlic clove. " +
  "Protein: 1 chicken thigh, sliced thin, pan-fried 4 min on medium-high heat. " +
  "Veg: 1 spring onion sliced, a handful of spinach. " +
  "Egg: 1, boiled 6 min, halved. " +
  "Toppings: sesame seeds, chilli oil. " +
  "Method: boil water on high 2 min; noodles in, simmer 2 min; stir in broth mix; " +
  "add chicken and spinach 1 min; rest off the heat 1 min. " +
  "Bowl it, top with egg, onion, sesame. " +
  "Variations: prawns + lime instead of chicken; or mushrooms + tofu, veg stock. " +
  "Tips: never drain the broth; start the egg in cold water; " +
  "eat within 5 minutes, before the noodles swell.";

// Gate: the entry must be UTF-8 text of 1–1000 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1–1000 character gate`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only whitespace");
}

// Completeness gate: every required element must be present before we write.
const required: [string, RegExp][] = [
  ["one pack", /one pack/i],
  ["broth amount", /500ml water/],
  ["soy amount", /1 tsp soy sauce/],
  ["sesame oil amount", /1 tsp sesame oil/],
  ["chilli amount", /1\/2 tsp chilli flakes/],
  ["garlic amount", /1 crushed garlic clove/],
  ["protein amount", /1 chicken thigh/],
  ["vegetable amount", /1 spring onion/],
  ["egg amount", /Egg: 1, boiled 6 min/],
  ["toppings", /Toppings: sesame seeds, chilli oil/],
  ["timed steps", /boil water on high 2 min; noodles in, simmer 2 min/],
  ["heat levels", /medium-high heat/],
  ["variation 1", /prawns \+ lime/],
  ["variation 2", /mushrooms \+ tofu/],
  ["tip 1", /never drain the broth/],
  ["tip 2", /start the egg in cold water/],
  ["tip 3", /eat within 5 minutes/],
];
for (const [name, pattern] of required) {
  if (!pattern.test(ENTRY)) {
    throw new Error(`required element missing from entry: ${name}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip gate: the file on disk must be byte-identical to the validated text.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip check failed: /output/entry.txt differs from the entry text");
}
const writtenHash = createHash("sha256").update(written, "utf8").digest("hex");

const sha256 = createHash("sha256").update(ENTRY, "utf8").digest("hex");
if (writtenHash !== sha256) {
  throw new Error("round-trip check failed: sha256 mismatch after write");
}
console.log(`entry.txt written: ${ENTRY.length} chars, sha256 ${sha256}`);
