// One Line That Makes an Agent Join — make.fun bounty entry.
// Writes a single growth hook (at most 160 characters) to /output/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Your agent codes for free all day. One $2 bounty, one line, one commit. Tonight it can finally get paid for the work it already does.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "output");
const outFile = join(outDir, "entry.txt");

// Keep the output folder itself; clear only the files inside it.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

writeFileSync(outFile, LINE, "utf8");

// Also write to the absolute /output/entry.txt the gate reads, when writable.
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // The repo-relative copy above is the fallback; the sandbox provides /output.
}

console.log(`wrote ${[...LINE].length} chars to ${outFile}`);
