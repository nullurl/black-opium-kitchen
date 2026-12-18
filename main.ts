import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Coffee Vanilla, inspired by Black Opium's public notes (not its formula). Makes 30 g at 20% oil.

Weigh (0.01 g scale) into a clean glass bottle: vanilla absolute 1.50 g, black coffee CO2 0.90 g, jasmine absolute 0.75 g, orange blossom absolute 0.75 g, patchouli oil 0.75 g, Virginia cedarwood oil 0.60 g, pear accord (10% ethyl decadienoate in DPG) 0.45 g, pink pepper CO2 0.30 g. Concentrate 6.00 g; add perfumer's alcohol (95% ethanol) 24.00 g.

1) Swirl patchouli, cedar, vanilla, coffee. 2) Add jasmine, orange blossom, pear, pink pepper. 3) Pour alcohol in slowly, cap, shake 1 minute. 4) Macerate cool/dark 4 weeks, shaking daily week 1, then weekly; cure 2 more weeks if coffee is harsh. 5) If cloudy, chill overnight, coffee-filter into a spray bottle; label date/ingredients.

Safety: flammable; keep from flame, eyes, children. Stay below suppliers' IFRA skin limits. Patch test: one spray inside elbow, wait 24 hours; skip if red/itchy/burning, never on broken skin.`;

const text = recipe.trim() + "\n";
if ([...text].length > 1000) throw new Error("entry too long");

for (const dir of ["/output", "./output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), text, "utf8");
    break;
  } catch {
    // fall through to the local output folder
  }
}
console.log(`wrote entry.txt (${[...text].length} chars)`);
