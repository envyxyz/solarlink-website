// Shared by snapshot.mjs and diff.mjs, so a live page and a built page are read and counted the same way.
export const SITE = "https://solarlink.com.pk";

const decode = (s) =>
  s
    ?.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim() ?? null;

const attr = (tag, name) => tag?.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`, "i"))?.slice(1).find((v) => v !== undefined) ?? null;
const tags = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi"))].map((m) => m[0]);

/** Title, description, canonical, h1, words (in <main>, else <body>) and internal link paths of one HTML page. */
export function readPage(html, url) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, " ");
  const main = clean.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? clean.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? clean;
  const links = new Set();
  for (const a of tags(clean, "a")) {
    const href = decode(attr(a, "href"));
    if (!href || href.startsWith("#")) continue;
    try {
      const u = new URL(href, url);
      if (u.protocol.startsWith("http") && u.hostname.replace(/^www\./, "") === new URL(SITE).hostname) links.add(u.pathname);
    } catch {
      // not a URL: ignore
    }
  }
  return {
    title: decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]),
    description: decode(attr(tags(html, "meta").find((t) => attr(t, "name") === "description"), "content")),
    canonical: attr(tags(html, "link").find((t) => attr(t, "rel") === "canonical"), "href"),
    h1: [...clean.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => decode(m[1].replace(/<[^>]+>/g, " "))),
    words: (decode(main.replace(/<[^>]+>/g, " ")) ?? "").split(" ").filter(Boolean).length,
    internalLinks: [...links].sort(),
  };
}
