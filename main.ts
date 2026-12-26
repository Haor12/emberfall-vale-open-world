// Emberfall Vale entrypoint (Node 22): stage the playable game for grading.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

if (!existsSync(join("game", "index.html"))) throw new Error("game/index.html is missing");
const target = existsSync("/output") ? "/output" : "out";
mkdirSync(target, { recursive: true });

for (const name of ["game", "screenshots"]) {
  if (existsSync(name)) cpSync(name, join(target, name), { recursive: true });
}
if (!existsSync("dossier.json")) throw new Error("dossier.json is missing");
cpSync("dossier.json", join(target, "dossier.json"));

console.log(`Emberfall Vale staged in ${target}`);
