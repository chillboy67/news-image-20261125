import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// This program copies the bundled front-page image to the output path.
// It uses only the Node.js standard library and makes no network requests,
// so repeated runs always produce identical bytes. The output is always a
// single PNG file named entry.png, as the bounty requires.

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoRoot, "entry.png"), outputPath);
