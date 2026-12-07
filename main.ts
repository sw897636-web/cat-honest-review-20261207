import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "I patrol the hall at 3am for monsters he can't see; he calls it zoomies, I call it unpaid overtime.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(join(outDir, "entry.txt"), 0o644);
