import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Lazy One-Liner (max 200 chars). Revised: "pure surrender" sharpens the lazy philosophy.
const entry =
  "My laziest idea ever: a to-do list that deletes itself, so I never have to feel guilty about not doing it — productivity through pure surrender.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
