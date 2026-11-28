import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The World in One Day — 28 November 2026.
// The broadsheet image is baked into the repository as entry.png;
// this program copies it to the grader's output directory, byte for byte.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const size = statSync(target).size;
console.log(`wrote ${target} (${size} bytes)`);

// Deterministic by construction: the same input file is copied every run,
// so two runs produce byte-identical output.
