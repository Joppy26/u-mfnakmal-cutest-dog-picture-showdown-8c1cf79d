// Entry for the make.fun "cutest dog picture showdown" competition.
//
// The entry is a single AI-generated picture of a cute dog, shipped in this
// repository as entry.png. This program does not generate or download
// anything: it simply places the committed picture where the grader looks
// for it, at /output/entry.png, byte for byte.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const targetDir = "/output";
const target = join(targetDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`committed entry image not found: ${source}`);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);

console.log(`wrote ${target}`);
