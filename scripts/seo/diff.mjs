// Compares a live snapshot (snapshot.mjs) with the static build in out/.
//   node scripts/seo/diff.mjs [snapshot.json] [--max-shrink 0.3]
// With no file it reads the newest docs/qa/seo-snapshot-live-*.json. Each old path is followed through
// public/_redirects to its new page. FAIL: no built page, or more than 30% fewer words or internal links.
// WARN: title or h1 changed (check the ranking phrase in docs/KEYWORD-MAP.md is still there).
// A URL merged into another page (a hub, or another outlet) is only checked for that page existing.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { readPage, SITE } from "./page.mjs";

const args = process.argv.slice(2);
const max = Number(args.includes("--max-shrink") ? args[args.indexOf("--max-shrink") + 1] : 0.3);
const newest = readdirSync("docs/qa").filter((f) => /^seo-snapshot-live-.*\.json$/.test(f)).sort().at(-1);
const file = args.find((a) => a.endsWith(".json")) ?? (newest && `docs/qa/${newest}`);
if (!file || !existsSync("out")) {
  console.error(`seo diff not run: ${file ? "out/ is missing, build first" : "no snapshot, run snapshot.mjs first"}`);
  process.exit(2);
}

const redirects = new Map(
  readFileSync("public/_redirects", "utf8")
    .split(/\r?\n/)
    .filter((l) => l.startsWith("/"))
    .map((l) => l.split(/\s+/)),
);

const fails = [];
const warns = [];
let compared = 0;
for (const old of JSON.parse(readFileSync(file, "utf8")).pages) {
  if (old.finalStatus !== 200) {
    warns.push(`${old.path}: not a 200 in the snapshot, skipped`);
    continue;
  }
  const target = redirects.get(old.path) ?? old.path;
  const built = `out${target}index.html`;
  if (!existsSync(built)) {
    fails.push(`${old.path}: missing page, ${target} is not in out/`);
    continue;
  }
  if (target !== old.path && target !== old.path.replace(/(\/index)?\.html$/, "/")) continue;
  compared++;
  const now = readPage(readFileSync(built, "utf8"), SITE + target);
  if (old.title !== now.title) warns.push(`${target}: title "${old.title}" -> "${now.title}"`);
  if (JSON.stringify(old.h1) !== JSON.stringify(now.h1)) warns.push(`${target}: h1 ${JSON.stringify(old.h1)} -> ${JSON.stringify(now.h1)}`);
  if (now.words < old.words * (1 - max)) fails.push(`${target}: thinner, ${old.words} -> ${now.words} words`);
  if (now.internalLinks.length < old.internalLinks.length * (1 - max)) fails.push(`${target}: fewer internal links, ${old.internalLinks.length} -> ${now.internalLinks.length}`);
}

for (const w of warns) console.log(`WARN ${w}`);
for (const f of fails) console.log(`FAIL ${f}`);
console.log(`${file} against out/: ${compared} pages compared, ${fails.length} FAIL, ${warns.length} WARN`);
process.exitCode = fails.length ? 1 : 0;
