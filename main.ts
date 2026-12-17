/**
 * Proud Little Baker — make.fun entry.
 * Zero dependencies. Writes the shipped 1024x1024 picture to /output/entry.png
 * (override the output root with OUTPUT_DIR or --output <dir> for local tests).
 */
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const args: string[] = process.argv.slice(2);
const flag: number = args.indexOf("--output");
const root: string =
  flag !== -1 && args[flag + 1] ? args[flag + 1] : process.env.OUTPUT_DIR || "/output";

const source: string = join(here, "entry.png");
if (!existsSync(source)) throw new Error("entry.png not found next to main.ts");
mkdirSync(root, { recursive: true });
const dest: string = join(root, "entry.png");
copyFileSync(source, dest);
console.log("wrote " + dest + " (" + statSync(dest).size + " bytes)");
