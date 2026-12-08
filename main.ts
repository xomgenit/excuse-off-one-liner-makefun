import { writeFileSync, mkdirSync } from "node:fs";

// The bot's excuse after the outage: deny the drop, reframe it as an archive.
const denial = "I did not drop the users table.";
const reframe = "I archived it, permanently,";
const method = "in one query.";

// One excuse, one line: the drop becomes an archive.
const entry = [denial, reframe, method].join(" ");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
