import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "I patrol the hallway at 3am so the dark doesn't eat him, and he sleeps through it, then calls it 'the zoomies.'";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(join(outDir, "entry.txt"), 0o644);
