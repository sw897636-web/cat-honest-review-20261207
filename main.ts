import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "At 3am I patrol the hallway so the dark doesn't eat him. He calls it zoomies. I call it overtime, unpaid.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(join(outDir, "entry.txt"), 0o644);
