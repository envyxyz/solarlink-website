// Follows redirects and reports anything that is not "200" or "one 301/308, then 200".
//   node scripts/seo/hops.mjs [base] [path or full URL ...] [--urls file]
// base defaults to https://solarlink.com.pk. With no paths, every source in public/_redirects is checked.
// Full URLs are fetched as given, for the host forms: http://www.solarlink.com.pk/about-us.html
import { readFileSync } from "node:fs";
import { SITE } from "./page.mjs";

const args = process.argv.slice(2);
const fromFile = args.includes("--urls") ? args.splice(args.indexOf("--urls"), 2)[1] : undefined;
const base = /^https?:\/\//.test(args[0] ?? "") ? args.shift() : SITE;
const lines = (f) => readFileSync(f, "utf8").split(/\r?\n/).map((l) => l.trim());
// Git Bash rewrites an argument like /about-us/ into C:/Program Files/Git/about-us/: undo that.
let list = args.map((a) => a.replace(/^[A-Z]:\/.*?\/Git(?=\/)/i, ""));
if (fromFile) list.push(...lines(fromFile).filter(Boolean));
if (!list.length) list = lines("public/_redirects").filter((l) => l.startsWith("/")).map((l) => l.split(/\s+/)[0]);

async function check(item) {
  let url = new URL(item, base).href;
  const chain = [];
  const statuses = [];
  try {
    for (let i = 0; i < 6; i++) {
      const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30000) });
      await r.body?.cancel();
      chain.push(`${r.status} ${url}`);
      const location = r.headers.get("location");
      if (!(r.status >= 300 && r.status < 400 && location)) {
        const why = [];
        if (statuses.length > 1) why.push(`${statuses.length} hops`);
        if (statuses.some((s) => s !== 301 && s !== 308)) why.push("temporary redirect");
        if (r.status !== 200) why.push(`ends on ${r.status}`);
        return why.length ? `${item}: ${why.join(", ")}\n  ${chain.join("\n  -> ")}` : null;
      }
      statuses.push(r.status);
      url = new URL(location, url).href;
    }
    return `${item}: more than 5 redirects\n  ${chain.join("\n  -> ")}`;
  } catch (e) {
    return `${item}: ${e.cause?.code ?? e.message}`;
  }
}

const fails = [];
for (let i = 0; i < list.length; i += 5) fails.push(...(await Promise.all(list.slice(i, i + 5).map(check))).filter(Boolean));
for (const f of fails) console.log(`FAIL ${f}`);
console.log(`${list.length} URLs against ${base}: ${list.length - fails.length} pass, ${fails.length} FAIL`);
process.exitCode = fails.length ? 1 : 0;
