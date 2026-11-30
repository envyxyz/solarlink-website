// Cuts each appliance out of a full-room render by diffing it against the empty-room render (same camera, same light).
// Usage and the boxes file format: design/img/p-calculator.txt.
import sharp from "sharp";
import { mkdirSync, readFileSync } from "node:fs";
import { basename } from "node:path";
import { parseArgs } from "node:util";
import { toolsContent } from "../src/content/tools.ts";

/** @typedef {import("../src/lib/calc/types.ts").Box} Box */
/** @typedef {[number, number][]} Polygon */
/** @typedef {{ appliance: import("../src/lib/calc/types.ts").ApplianceId, box: Box, solid?: Polygon[], cut?: Polygon[], extend?: { polygon: Polygon, from: number, slope: number } }} Cut */

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: "string", default: "public/images/calculator" },
    debug: { type: "string" }, // write a diff map here: red = differs outside all boxes, blue = inside
    name: { type: "string" },
    width: { type: "string", default: "1600" },
    threshold: { type: "string", default: "24" }, // 0 to 255, largest channel difference
    blur: { type: "string", default: "2" }, // feather sigma, px at output width
    "max-outside": { type: "string", default: "0.5" }, // percent of the pixels outside all boxes allowed to differ
  },
});

const fail = (message) => {
  console.error(`room-cut: ${message}`);
  process.exit(1);
};

const [emptyPath, fullPath, boxesPath] = positionals;
if (!boxesPath) fail("usage: node scripts/room-cut.mjs <empty.png> <full.png> <boxes.json> [--out dir] [--name project] [--width 1600] [--threshold 24] [--blur 2] [--max-outside 0.5]");
const num = (key) => {
  const n = Number(values[key]);
  if (!Number.isFinite(n) || n < 0) fail(`--${key} must be a number, 0 or more`);
  return n;
};
const threshold = num("threshold");
const sigma = num("blur");
const maxOutside = num("max-outside");
const prefix = values.name ?? basename(emptyPath).replace(/-room-empty\.\w+$|\.\w+$/, "");

/** @type {Cut[]} */
const cuts = JSON.parse(readFileSync(boxesPath, "utf8"));
const known = new Set(toolsContent.appliances.map((a) => a.id));
if (!Array.isArray(cuts) || cuts.length === 0) fail(`${boxesPath}: expected a non-empty array`);
const seen = new Set();
for (const { appliance, box } of cuts) {
  if (!known.has(appliance)) fail(`unknown appliance id "${appliance}"`);
  if (seen.has(appliance)) fail(`"${appliance}" is listed twice`);
  seen.add(appliance);
  const { left, top, width, height } = box ?? {};
  if (![left, top, width, height].every(Number.isFinite) || left < 0 || top < 0 || width <= 0 || height <= 0 || left + width > 100 || top + height > 100)
    fail(`"${appliance}": box must be percentages inside the image, got ${JSON.stringify(box)}`);
}

const [emptyMeta, fullMeta] = await Promise.all([sharp(emptyPath).metadata(), sharp(fullPath).metadata()]);
const aspect = (m) => m.width / m.height;
if (Math.abs(aspect(emptyMeta) / aspect(fullMeta) - 1) > 0.005)
  fail(`renders misaligned: empty is ${emptyMeta.width}x${emptyMeta.height}, full is ${fullMeta.width}x${fullMeta.height}`);

// Same 4:3 cover resize as the room image in scripts/images.mjs, so the percentages line up with the shipped picture.
const W = Math.min(num("width"), emptyMeta.width, fullMeta.width);
const H = Math.round((W * 3) / 4);
const load = (path) => sharp(path).resize({ width: W, height: H, fit: "cover", position: "centre" }).removeAlpha().toColourspace("srgb");
const raw = (pipeline) => pipeline.raw().toBuffer();
// A light pre-blur keeps render and compression noise out of the difference.
const [emptySoft, fullSoft, fullRgb] = await Promise.all([raw(load(emptyPath).blur(1)), raw(load(fullPath).blur(1)), raw(load(fullPath))]);

const mask = Buffer.alloc(W * H);
for (let i = 0, p = 0; i < mask.length; i++, p += 3) {
  const diff = Math.max(Math.abs(fullSoft[p] - emptySoft[p]), Math.abs(fullSoft[p + 1] - emptySoft[p + 1]), Math.abs(fullSoft[p + 2] - emptySoft[p + 2]));
  if (diff > threshold) mask[i] = 255;
}

const rects = cuts.map(({ appliance, box, solid, cut, extend }) => {
  const x = Math.floor((box.left / 100) * W);
  const y = Math.floor((box.top / 100) * H);
  return {
    appliance,
    solid,
    cut,
    extend,
    x,
    y,
    w: Math.min(W, Math.ceil(((box.left + box.width) / 100) * W)) - x,
    h: Math.min(H, Math.ceil(((box.top + box.height) / 100) * H)) - y,
  };
});

// Alignment: outside every box the two renders must be the same picture.
const inside = new Uint8Array(W * H);
for (const r of rects) for (let y = r.y; y < r.y + r.h; y++) inside.fill(1, y * W + r.x, y * W + r.x + r.w);
let outside = 0;
let changed = 0;
for (let i = 0; i < mask.length; i++) {
  if (inside[i]) continue;
  outside++;
  if (mask[i]) changed++;
}
const percentOutside = outside ? (changed / outside) * 100 : 0;
if (values.debug) {
  const dbg = Buffer.from(fullRgb);
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    dbg.set(inside[i] ? [0, 160, 255] : [255, 0, 0], i * 3);
  }
  const frames = rects.map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="none" stroke="#000"/>`).join("");
  await sharp(dbg, { raw: { width: W, height: H, channels: 3 } }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${frames}</svg>`) }]).png().toFile(values.debug);
}
console.log(`outside all boxes: ${percentOutside.toFixed(3)}% of pixels differ (limit ${maxOutside}%)`);
if (percentOutside > maxOutside) fail("renders misaligned (or a box is missing or too small): nothing written");

// Feather: blur the hard mask, then double it so the object stays fully opaque and only its outer edge fades.
const soft = sigma >= 0.3 ? await raw(sharp(mask, { raw: { width: W, height: H, channels: 1 } }).blur(sigma).extractChannel(0)) : mask;

// Optional shapes, in pixels of the full render (mapped through the same cover resize as the picture).
const scale = Math.max(W / fullMeta.width, H / fullMeta.height);
const toX = (x) => x * scale - (fullMeta.width * scale - W) / 2;
const toY = (y) => y * scale - (fullMeta.height * scale - H) / 2;
const stencil = async (polygons) => {
  if (!polygons) return null;
  const shapes = polygons.map((p) => `<polygon fill="#fff" points="${p.map(([x, y]) => `${toX(x)},${toY(y)}`).join(" ")}"/>`);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#000"/>${shapes.join("")}</svg>`;
  return raw(sharp(Buffer.from(svg)).extractChannel(0));
};
const stencils = await Promise.all(rects.map(async ({ solid, cut, extend }) => ({
  solid: await stencil(solid),
  cut: await stencil(cut),
  extend: await stencil(extend && [extend.polygon]),
})));

const pieces = rects.map((r, index) => {
  const shape = stencils[index];
  const rgba = Buffer.alloc(r.w * r.h * 4);
  let solid = 0;
  let clipped = false;
  for (let y = 0; y < r.h; y++) {
    for (let x = 0; x < r.w; x++) {
      const src = (r.y + y) * W + r.x + x;
      const dst = (y * r.w + x) * 4;
      fullRgb.copy(rgba, dst, src * 3, src * 3 + 3);
      const keep = 255 - (shape.cut?.[src] ?? 0);
      rgba[dst + 3] = Math.round((Math.max(Math.min(255, soft[src] * 2), shape.solid?.[src] ?? 0) * keep) / 255);
      const paint = shape.extend?.[src] ?? 0;
      if (paint) {
        // Hidden behind a neighbour: repeat the visible face from column `from`, running along its isometric `slope`.
        const fx = Math.round(toX(r.extend.from));
        const fy = Math.round(r.y + y + (r.x + x - fx) * r.extend.slope);
        const from = (fy * W + fx) * 3;
        for (let c = 0; c < 3; c++) rgba[dst + c] = Math.round((fullRgb[from + c] * paint + rgba[dst + c] * (255 - paint)) / 255);
        rgba[dst + 3] = Math.max(rgba[dst + 3], paint);
      }
      if (!mask[src] || keep < 255) continue;
      solid++;
      if ((x === 0 && r.x > 0) || (y === 0 && r.y > 0) || (x === r.w - 1 && r.x + r.w < W) || (y === r.h - 1 && r.y + r.h < H)) clipped = true;
    }
  }
  if (!solid) fail(`"${r.appliance}": nothing differs inside its box: nothing written`);
  if (clipped) console.warn(`warning: "${r.appliance}" reaches the edge of its box; widen the box`);
  return { ...r, rgba };
});

rects.forEach((a, i) => {
  for (const b of rects.slice(i + 1))
    if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h)
      console.warn(`warning: boxes "${a.appliance}" and "${b.appliance}" overlap; one cut-out may show part of the other`);
});

mkdirSync(values.out, { recursive: true });
const slots = [];
for (const { appliance, x, y, w, h, rgba } of pieces) {
  const stem = `${prefix}-room-${appliance}`;
  const cut = () => sharp(rgba, { raw: { width: w, height: h, channels: 4 } });
  await cut().webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(`${values.out}/${stem}.webp`);
  await cut().avif({ quality: 60, effort: 6 }).toFile(`${values.out}/${stem}.avif`);
  const pct = (v, total) => Number(((v / total) * 100).toFixed(3));
  slots.push({
    appliance,
    image: { stem: `/images/calculator/${stem}`, width: w, height: h },
    box: { left: pct(x, W), top: pct(y, H), width: pct(w, W), height: pct(h, H) },
  });
}
console.log(`room ${W}x${H}, ${slots.length} cut-outs in ${values.out}. Slots (add alt text in content):`);
console.log(JSON.stringify(slots, null, 2));
