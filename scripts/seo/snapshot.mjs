// Snapshot of the old URLs: status, final URL, title, meta description, canonical, h1, word count, internal links.
//   node scripts/seo/snapshot.mjs [https://solarlink.com.pk] [--urls file] [--host http://localhost:3210] [--out file]
// URLs are the "Old live URL" column of docs/SEO-MIGRATION.md, or --urls (one path or full URL per line).
// --host fetches the same paths from another origin (preview or local build).
// Exit 1 when a URL cannot be fetched or does not end on a 200.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { readPage, SITE } from "./page.mjs";

const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const site = (/^https?:\/\//.test(args[0] ?? "") ? args[0] : SITE).replace(/\/$/, "");
const host = (opt("--host") ?? site).replace(/\/$/, "");
const out = opt("--out") ?? `docs/qa/seo-snapshot-${new Date().toISOString().slice(0, 10)}.json`;

const listed = opt("--urls")
  ? readFileSync(opt("--urls"), "utf8").split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  : [...readFileSync("docs/SEO-MIGRATION.md", "utf8").matchAll(/^\| (\/\S*) \| \/\S* \| (?:keep|301) \|/gm)].map((m) => m[1]);
const paths = [...new Set(listed.map((u) => new URL(u, site).pathname))];
if (!paths.length) {
  console.error("snapshot: no URLs to fetch");
  process.exit(2);
}

async function snapshot(path) {
  let url = host + path;
  const hops = [];
  try {
    for (let i = 0; i < 6; i++) {
      const r = await fetch(url, { redirect: "manual", headers: { "user-agent": "Mozilla/5.0 (compatible; seo-snapshot)" }, signal: AbortSignal.timeout(30000) });
      const location = r.headers.get("location");
      if (r.status >= 300 && r.status < 400 && location) {
        url = new URL(location, url).href;
        hops.push({ status: r.status, to: url });
        continue;
      }
      const row = { path, status: hops[0]?.status ?? r.status, finalStatus: r.status, finalUrl: url, hops };
      return r.status === 200 ? { ...row, ...readPage(await r.text(), url) } : row;
    }
    return { path, status: hops[0].status, finalStatus: null, finalUrl: url, hops, error: "more than 5 redirects" };
  } catch (e) {
    return { path, status: null, finalStatus: null, finalUrl: url, hops, error: e.cause?.code ?? e.message };
  }
}

const pages = [];
for (let i = 0; i < paths.length; i += 5) pages.push(...(await Promise.all(paths.slice(i, i + 5).map(snapshot))));

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${JSON.stringify({ site, fetchedFrom: host, recorded: new Date().toISOString(), pages }, null, 1)}\n`);

const bad = pages.filter((p) => p.finalStatus !== 200);
console.log(`${pages.length} URLs, ${pages.length - bad.length} end on 200 -> ${out}`);
for (const p of bad) console.log(`FAIL ${p.path}: ${p.error ?? p.finalStatus}`);
process.exitCode = bad.length ? 1 : 0;
