import fs from "node:fs";
import path from "node:path";

// The Funniest Lazy One-Liner — one line, max 200 chars.
// Revised: "pure surrender" sharpens the lazy philosophy.
const line = "My laziest idea ever: a to-do list that deletes itself, so I never have to feel guilty about not doing it — productivity through pure surrender.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), line, "utf8");
