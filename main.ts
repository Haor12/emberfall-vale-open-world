// Node 22 entry: copies game/, screenshots/ and dossier.json to /output (or ./out locally).
import { cpSync, mkdirSync, existsSync } from "node:fs";
for (const p of ["game/index.html", "dossier.json"]) if (!existsSync(p)) throw new Error(`missing ${p}`);
const out = existsSync("/output") ? "/output" : "out";
mkdirSync(out, { recursive: true });
cpSync("game", `${out}/game`, { recursive: true });
if (existsSync("screenshots")) cpSync("screenshots", `${out}/screenshots`, { recursive: true });
cpSync("dossier.json", `${out}/dossier.json`);
console.log("wrote", out);
