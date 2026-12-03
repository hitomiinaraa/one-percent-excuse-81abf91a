// Morning light rested gently on the quiet shoreline rocks.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Tell my charger I loved her, I die at 1%.", "utf8");
