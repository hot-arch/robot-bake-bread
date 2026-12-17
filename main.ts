/**
 * Proud Little Baker — make.fun entry.
 * Zero dependencies. Writes the shipped 1024x1024 picture to /output/entry.png
 * (override the output root with OUTPUT_DIR or --output <dir> for local tests).
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const args: string[] = process.argv.slice(2);
const flag: number = args.indexOf("--output");
const root: string =
  flag !== -1 && args[flag + 1] ? args[flag + 1] : process.env.OUTPUT_DIR || "/output";

const source: string = join(here, "entry.png");
if (!existsSync(source)) throw new Error("entry.png not found next to main.ts");

// Fail loudly rather than ship a corrupt or truncated picture: check the
// PNG signature and that the file is a plausible size for a 1024x1024 image.
const header: Buffer = readFileSync(source).subarray(0, 8);
const pngSignature: number[] = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngSignature.every((byte, i) => header[i] === byte)) {
  throw new Error("entry.png does not start with a PNG signature");
}
if (statSync(source).size < 10_000) {
  throw new Error("entry.png is suspiciously small; refusing to ship it");
}
mkdirSync(root, { recursive: true });
const dest: string = join(root, "entry.png");
copyFileSync(source, dest);
const written: number = statSync(dest).size;
if (written !== statSync(source).size) {
  throw new Error("copy size mismatch: wrote " + written + " bytes");
}
console.log("wrote " + dest + " (" + written + " bytes, PNG verified)");
