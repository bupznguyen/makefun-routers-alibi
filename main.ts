// The Router's Alibi — make.fun one-line mini entry.
// Writes one funny line, in the WiFi router's own voice, to entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't drop the job interview — I heard 'we'll be in touch' and panicked harder than you did.";

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only whitespace.
// Count code points (not UTF-16 units) so the gate matches the scorer's character count.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, { encoding: "utf8", mode: 0o644 });
// The file (never the output directory) must be world-readable for the
// grader, which reads as another user; the umask may otherwise leave 0640.
chmodSync(entryPath, 0o644);
