// Each format skill has to work when it is installed on its own, so it carries its own copy of the shared guides
// (skills/whatif/references) and of its worked examples (examples/). Edit the originals, then run: node sync-shared.mjs
// `node sync-shared.mjs --check` changes nothing and fails if a copy is out of date.
import { cpSync, existsSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = import.meta.dirname;
const GUIDES = ["method.md", "writing.md", "review.md"];
const EXAMPLES = {
  runaway: ["pass-the-note"],
  drill: ["rip-current", "smoke-alarm", "grease-fire"],
  "field-guide": ["the-long-summer"],
  specimen: ["glass-tear"],
};
const check = process.argv.includes("--check");
const stale = [];
const files = (dir) => (existsSync(dir) ? readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name).slice(dir.length + 1)).sort() : []);

for (const [skill, examples] of Object.entries(EXAMPLES)) {
  const dir = join(root, "skills", skill);
  for (const g of GUIDES) {
    const from = join(root, "skills/whatif/references", g), to = join(dir, "references", g);
    if (!check) cpSync(from, to);
    else if (!existsSync(to) || !readFileSync(from).equals(readFileSync(to))) stale.push(`${skill}/references/${g}`);
  }
  for (const e of examples) {
    const from = join(root, "examples", e), to = join(dir, "examples", e);
    if (!check) { rmSync(to, { recursive: true, force: true }); cpSync(from, to, { recursive: true }); }
    else if (files(from).join() !== files(to).join() || files(from).some((f) => !readFileSync(join(from, f)).equals(readFileSync(join(to, f))))) stale.push(`${skill}/examples/${e}`);
  }
}
if (stale.length) { console.error(`Out of date, run node sync-shared.mjs:\n${stale.join("\n")}`); process.exit(1); }
console.log(check ? "every copy matches" : "copies updated");
