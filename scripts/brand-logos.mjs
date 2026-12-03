// Brand logos for the conveyor belt. Reads ../growth/Brand/Partners/<slug>.{svg,png,webp,jpg}, removes a flat
// background, trims, and writes public/images/brands/<slug>-logo.webp (plus -logo-dark.webp when parts of the
// mark would vanish on the dark theme) and src/content/brand-logos.ts. Run: node scripts/brand-logos.mjs [sheet.png]
import sharp from "sharp";
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const SRC = "../growth/Brand/Partners";
const OUT = "public/images/brands";
/** The box a logo is fitted into, at 2x of the 144 by 40 CSS pixels the belt shows. */
const BOX = { width: 288, height: 80 };
const LIGHT_INK = [242, 244, 238]; // --ink on the dark theme

const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

/** Raw RGBA of the source, large enough to trim cleanly. */
async function load(file) {
  const img = sharp(file, file.endsWith(".svg") ? { density: 300 } : {});
  return img.resize({ width: 1000, height: 600, fit: "inside", withoutEnlargement: !file.endsWith(".svg") })
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
}

/** Clears an opaque flat background by flooding from the edges. A white-on-colour mark takes the colour. */
function clearBackground({ data, info: { width, height } }) {
  const at = (x, y) => (y * width + x) * 4;
  const corners = [at(0, 0), at(width - 1, 0), at(0, height - 1), at(width - 1, height - 1)];
  if (corners.some((i) => data[i + 3] < 250)) return;
  const bg = [0, 1, 2].map((c) => data[corners[0] + c]);
  const far = (i) => Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2]);
  const queue = [];
  const seen = new Uint8Array(width * height);
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height || seen[y * width + x]) return;
    seen[y * width + x] = 1;
    if (far(at(x, y)) < 48) queue.push([x, y]);
  };
  for (let x = 0; x < width; x++) (push(x, 0), push(x, height - 1));
  for (let y = 0; y < height; y++) (push(0, y), push(width - 1, y));
  while (queue.length) {
    const [x, y] = queue.pop();
    data[at(x, y) + 3] = 0;
    (push(x + 1, y), push(x - 1, y), push(x, y + 1), push(x, y - 1));
  }
}

/** Logos drawn for a dark ground: their white parts would vanish on the light theme, so they turn near-black. */
const WHITE_PARTS = new Set(["aiko", "coretech", "fronus", "inverex"]);
function inkWhite(data) {
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    if (lum(r, g, b) > 0.82 && Math.max(r, g, b) - Math.min(r, g, b) < 30) data.set([11, 15, 10], i);
  }
}

/** Dark-theme copy: dark greys turn light and dark colours are lifted, keeping their hue. Null when nothing changed. */
function forDark(data) {
  const out = Buffer.from(data);
  let seen = 0, changed = 0;
  for (let i = 0; i < out.length; i += 4) {
    if (out[i + 3] < 128) continue;
    seen++;
    const rgb = [out[i], out[i + 1], out[i + 2]];
    const neutral = Math.max(...rgb) - Math.min(...rgb) < 48;
    if (lum(...rgb) >= (neutral ? 0.45 : 0.3)) continue;
    out.set(neutral ? LIGHT_INK : rgb.map((c) => Math.round(c + (255 - c) * 0.4)), i);
    changed++;
  }
  return changed / (seen || 1) > 0.05 ? out : null;
}

/** Taglines too small to read in the belt are cut off: the share of the trimmed height that stays. */
const KEEP_TOP = { longi: 0.7 };

const write = (data, info, file) =>
  sharp(data, { raw: info }).trim().resize({ ...BOX, fit: "inside" }).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(file);

const files = existsSync(SRC) ? readdirSync(SRC).filter((f) => /\.(svg|png|webp|jpe?g)$/i.test(f)).sort() : [];
if (!files.length) throw new Error(`No logo files in ${SRC}`);
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const logos = {};
const tiles = [];
for (const file of files) {
  const slug = file.replace(/\.\w+$/, "").toLowerCase();
  const { data, info } = await load(`${SRC}/${file}`);
  const raw = { width: info.width, height: info.height, channels: 4 };
  clearBackground({ data, info });
  if (WHITE_PARTS.has(slug)) inkWhite(data);
  let pixels = data, shape = raw;
  if (KEEP_TOP[slug]) {
    const t = await sharp(data, { raw }).trim().raw().toBuffer({ resolveWithObject: true });
    const height = Math.round(t.info.height * KEEP_TOP[slug]);
    shape = { width: t.info.width, height, channels: 4 };
    pixels = t.data.subarray(0, t.info.width * height * 4);
  }
  const base = `${OUT}/${slug}-logo.webp`;
  const size = await write(pixels, shape, base);
  const entry = { src: `/images/brands/${slug}-logo.webp`, width: Math.round(size.width / 2), height: Math.round(size.height / 2) };
  const dark = forDark(pixels);
  if (dark) {
    await write(dark, shape, `${OUT}/${slug}-logo-dark.webp`);
    entry.dark = `/images/brands/${slug}-logo-dark.webp`;
  }
  logos[slug] = entry;
  tiles.push({ light: base, dark: dark ? `${OUT}/${slug}-logo-dark.webp` : base });
}

writeFileSync(
  "src/content/brand-logos.ts",
  `// Written by scripts/brand-logos.mjs. Sources: growth/Brand/Partners/sources.csv in the client folder.\n` +
    `export type BrandLogo = { src: string; dark?: string; width: number; height: number };\n` +
    `export const brandLogos: Record<string, BrandLogo> = ${JSON.stringify(logos, null, 2)};\n`,
);

// Optional contact sheet for checking by eye: each logo on the light and the dark ground.
if (process.argv[2]) {
  const cell = { width: 320, height: 100 };
  const composite = [];
  for (const [i, t] of tiles.entries()) {
    for (const [col, file, bg] of [[0, t.light, "#f6f6f2"], [1, t.dark, "#0b0f0a"]]) {
      const tile = await sharp({ create: { ...cell, channels: 4, background: bg } })
        .composite([{ input: await sharp(file).png().toBuffer() }]).png().toBuffer();
      composite.push({ input: tile, left: col * cell.width, top: i * cell.height });
    }
  }
  await sharp({ create: { width: cell.width * 2, height: cell.height * tiles.length, channels: 4, background: "#888888" } })
    .composite(composite).png().toFile(process.argv[2]);
}
console.log(`brand logos: ${Object.keys(logos).join(", ")}`);
