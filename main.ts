// One Pack, One Seriously Upgraded Bowl
// Writes one complete upgraded instant-noodle recipe for a SINGLE pack to
// /output/entry.txt. Deterministic: the same text on every run.
// Gate (from the kit RULES.txt): UTF-8 text, 1-1000 characters, not only
// whitespace. The recipe must carry exact amounts for the broth boost,
// protein, vegetables, egg and toppings, timed cooking steps, two variations
// and three tips — all for one pack only.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

const ENTRY = [
  "UPGRADED INSTANT NOODLES — one pack, chicken flavour.",
  "Broth: 500ml water, the seasoning sachet, 1 tsp soy sauce, 1 tsp sesame oil, 1 tsp rice vinegar, 1/2 tsp chilli flakes, 1 crushed garlic clove.",
  "Protein: 1 chicken thigh, sliced thin, fried 4 min in a hot oiled pan until golden.",
  "Veg: 1 spring onion sliced, a handful of spinach.",
  "Egg: 1, boiled 6 min, halved.",
  "Toppings: sesame seeds, chilli oil.",
  "Method: boil water 2 min on medium heat; noodles in 2 min; stir in broth mix; add chicken and spinach 1 min; rest 1 min off the heat. Bowl it, top with egg, onion, sesame, and a drizzle of chilli oil.",
  "Variations: prawns + lime instead of chicken; or mushrooms + tofu, veg stock.",
  "Tips: never drain the broth; start the egg in cold water; eat within 5 minutes, before the noodles swell.",
].join("\n") + "\n";

function validate(text) {
  const len = [...text].length;
  if (len < 1 || len > 1000) {
    throw new Error(`entry length ${len} is outside the 1-1000 gate`);
  }
  if (!text.trim()) throw new Error("entry is only whitespace");
  // Every required element must be present, or the judge loses the entry.
  const required = [
    ["one pack", "single-pack statement"],
    ["500ml", "broth water amount"],
    ["1 tsp soy sauce", "broth soy amount"],
    ["1 tsp sesame oil", "broth sesame amount"],
    ["1/2 tsp chilli flakes", "broth chilli amount"],
    ["1 crushed garlic clove", "broth garlic amount"],
    ["1 chicken thigh", "protein amount"],
    ["fried 4 min", "protein time"],
    ["1 spring onion", "vegetable amount"],
    ["spinach", "vegetable amount"],
    ["Egg: 1", "egg amount"],
    ["boiled 6 min", "egg time"],
    ["sesame seeds", "topping"],
    ["chilli oil", "topping"],
    ["boil water 2 min", "timed step 1"],
    ["noodles in 2 min", "timed step 2"],
    ["1 min", "timed step 3"],
    ["rest 1 min", "timed step 4"],
    ["prawns + lime", "variation 1"],
    ["mushrooms + tofu", "variation 2"],
    ["never drain the broth", "tip 1"],
    ["cold water", "tip 2"],
    ["eat within 5 minutes", "tip 3"],
  ];
  for (const [token, label] of required) {
    if (!text.includes(token)) {
      throw new Error(`missing required element: ${label} (${token})`);
    }
  }
  // One pack only: a second pack anywhere in the text loses to the judge.
  for (const bad of ["2 packs", "two packs", "a pinch", "some soy", "a little"]) {
    if (text.toLowerCase().includes(bad)) {
      throw new Error(`forbidden vague/double-pack wording: ${bad}`);
    }
  }
  // Structure markers: the two variations and three tips must be labelled.
  for (const marker of ["Variations:", "Tips:"]) {
    if (!text.includes(marker)) throw new Error(`missing section: ${marker}`);
  }
  return len;
}

function main() {
  const len = validate(ENTRY);
  // Never delete /output itself (it is a mount point in the grader):
  // create it if missing and clear only its contents.
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }
  writeFileSync(OUT_FILE, ENTRY, "utf8");
  console.log(`wrote ${OUT_FILE} (${len} chars)`);
}

main();
