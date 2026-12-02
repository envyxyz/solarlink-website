// Converts design/img sources to public/images as AVIF + WebP at explicit widths (never upscaled)
// and writes src/content/images.ts with each output's real width and height.
import sharp from "sharp";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const JOBS = [
  { key: "hero", name: "hero", src: "design/img/hero.jpg", widths: [1376, 768] },
  // Shop preview tiles: 1024px squares shown at most 384px wide, so 640 covers 1.5x screens.
  { key: "productPanel", name: "product-panel", src: "design/img/product-panel.jpg", widths: [640] },
  { key: "productInverter", name: "product-inverter", src: "design/img/product-inverter.jpg", widths: [640] },
  { key: "productBattery", name: "product-battery", src: "design/img/product-battery.jpg", widths: [640] },
  // Service cards, 4:3. Stand-ins from the old site's CGI renders until agy's image quota resets (see docs/PHASES.md).
  { key: "serviceHomes", name: "service-homes", src: "design/img/src/service-homes.jpg", widths: [800], fit: { w: 4, h: 3 } },
  { key: "serviceBusiness", name: "service-business", src: "design/img/src/service-business.webp", widths: [800], fit: { w: 4, h: 3, position: "bottom" } },
  { key: "serviceFarms", name: "service-farms", src: "design/img/src/service-farms.jpg", widths: [800], fit: { w: 4, h: 3 } },
  { key: "serviceNetMetering", name: "service-netmetering", src: "design/img/src/service-netmetering.jpg", widths: [800], fit: { w: 4, h: 3 } },
  // Project photos: the client's own, 640 px wide at source (watermarked), kept at 16:10 and never upscaled.
];
// Placeholder diorama renders (design/img/p-placeholders.txt): 16:9 heroes at 1376 and 768, never upscaled; the UPS tile is square.
const PLACEHOLDERS = [
  ...["blog_growatt_vs_fronus_inverter_comparison.webp", "blog_how_to_size_solar_system_pakistan.jpg", "blog_net_metering_common_mistakes_pakistan.webp",
    "blog_net_metering_lesco_application_guide.jpg", "blog_net_metering_vs_battery_storage_pakistan.webp", "blog_on_grid_vs_hybrid_vs_off_grid_pakistan.jpg",
    "blog_solar_installation_red_flags_pakistan.webp", "blog_solar_panel_brands_comparison_pakistan.webp", "blog_solar_panel_cleaning_maintenance_pakistan.webp",
    "blog_solar_roi_payback_period_pakistan.jpg", "outlet_islamabad.webp", "outlet_lahore.webp", "outlet_sargodha.webp", "page_blog.jpg", "page_contact.jpg",
    "page_faqs.jpg", "page_financing.jpg", "page_how_solar_works.jpg", "page_net_metering_guide.jpg", "page_projects.jpg", "page_resources.webp",
    "page_warranty_and_support.jpg", "proj_bahria_town_phase_2_lahore_10kw.jpg", "proj_bahria_town_phase_6_islamabad_10kw.jpg",
    "proj_company_bagh_sargodha_10kw_farm.jpg", "proj_company_bagh_sargodha_4_5kw.webp", "proj_dha_phase_5_lahore_15kw.webp",
    "proj_gulberg_iii_lahore_20kw_commercial.webp", "proj_johar_town_lahore_4_5kw.webp", "proj_model_town_lahore_6kw.jpg",
    "proj_pwd_rawalpindi_12kw_hybrid.jpg", "proj_sector_i14_islamabad_8kw_hybrid.webp"].map((file) => {
    const stem = file.replace(/\.(webp|jpg)$/, "");
    return { key: stem.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase()), name: stem.replace(/_/g, "-"), src: `design/img/placeholders/${file}`, widths: [1376, 768] };
  }),
  { key: "productUps", name: "product-ups", src: "design/img/placeholders/product_ups.jpg", widths: [640] },
];
JOBS.push(...PLACEHOLDERS);
const FORMATS ={ avif: { quality: 55, effort: 6 }, webp: { quality: 78, effort: 6 } };

// Solar calculator (src/content/calculator.ts): one size per stem, no width suffix, never upscaled. A missing source is
// skipped. Appliance cut-outs come from scripts/room-cut.mjs. `node scripts/images.mjs calculator` runs only this part.
const CALC_SHOTS = [
  { out: "outside", src: "outside", width: 1600, ratio: 3 / 4 },
  { out: "room", src: "room-empty", width: 1600, ratio: 3 / 4 }, // same 4:3 centre crop as room-cut.mjs
  { out: "room-full", src: "room-full", width: 1600, ratio: 3 / 4 }, // the stand-in while the empty room is missing
];
mkdirSync("public/images/calculator", { recursive: true });
for (const id of ["home", "shop", "factory", "farm"]) {
  for (const { out, src, width, ratio } of CALC_SHOTS) {
    const stem = `design/img/calculator/${id}-${src}`;
    const source = [`${stem}.png`, `${stem}.jpg`].find((file) => existsSync(file));
    if (!source) {
      console.log(`skipped ${id}-${out}: missing ${stem}.png or .jpg (see design/img/p-calculator.txt)`);
      continue;
    }
    const meta = await sharp(source).metadata();
    // Neither side is upscaled. Cut-out boxes are percentages, so room-cut.mjs lines up whatever width ships.
    const w = Math.min(width, meta.width, Math.floor(meta.height / ratio));
    for (const [fmt, opts] of Object.entries(FORMATS)) {
      const file = `public/images/calculator/${id}-${out}.${fmt}`;
      const info = await sharp(source).resize({ width: w, height: Math.round(w * ratio), fit: "cover", position: "centre" })[fmt](opts).toFile(file);
      console.log(`${file} ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
    }
  }
}
if (process.argv[2] === "calculator") process.exit(0);

mkdirSync("public/images", { recursive: true });
const meta = {};
for (const { key, name, src, widths, fit } of JOBS) {
  const srcW = (await sharp(src).metadata()).width;
  meta[key] = {};
  for (const w of widths) {
    if (w > srcW) throw new Error(`${src}: ${w}px would upscale a ${srcW}px source`);
    for (const [fmt, opts] of Object.entries(FORMATS)) {
      const file = `public/images/${name}-${w}.${fmt}`;
      const resize = fit ? { width: w, height: Math.round((w * fit.h) / fit.w), fit: "cover", position: fit.position ?? "centre" } : { width: w, withoutEnlargement: true };
      const info = await sharp(src).resize(resize)[fmt](opts).toFile(file);
      meta[key][w] ??= { width: info.width, height: info.height };
      console.log(`${file} ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
    }
  }
}
// Nav logo: the wordmark of the client's light-background logo (design/img/logo-light.png, 952x170, from the old
// site's public/brand/logo-light.png), tagline cropped off, transparency kept. 740px wide is about 3x the 22px display height.
const LOGO = { src: "design/img/logo-light.png", crop: { left: 5, top: 2, width: 940, height: 84 }, width: 740 };
mkdirSync("public/images/brand", { recursive: true });
const logoBase = () => sharp(LOGO.src).extract(LOGO.crop).resize({ width: LOGO.width });
const logoWebp = await logoBase().webp({ quality: 92, effort: 6 }).toFile("public/images/brand/logo.webp");
const logoPng = await logoBase().png({ compressionLevel: 9 }).toFile("public/images/brand/logo.png");
meta.logo = { width: logoWebp.width, height: logoWebp.height };
// Dark-theme twin (the old site's logo-dark: light SOLAR, lime LINK), same crop and width, so the box is identical.
const LOGO_DARK = { src: "design/img/logo-old-dark.png", crop: { left: 3, top: 3, width: 940, height: 88 }, width: 740 };
const darkBase = () => sharp(LOGO_DARK.src).extract(LOGO_DARK.crop).resize({ width: LOGO_DARK.width, height: logoWebp.height });
await darkBase().webp({ quality: 92, effort: 6 }).toFile("public/images/brand/logo-dark.webp");
await darkBase().png({ compressionLevel: 9 }).toFile("public/images/brand/logo-dark.png");
console.log(`logo ${logoWebp.width}x${logoWebp.height} webp ${(logoWebp.size / 1024).toFixed(0)} KB, png ${(logoPng.size / 1024).toFixed(0)} KB`);
// Emblem: STAND-IN until the owner supplies the real S emblem from the logo library. It is the S glyph of the wordmark
// (first letter of design/img/logo-light.png), trimmed, never upscaled. Shown in the nav island.
const EMBLEM_CROP = { left: 5, top: 1, width: 111, height: 86 };
const emblemBase = () => sharp(LOGO.src).extract(EMBLEM_CROP).trim();
const emblemWebp = await emblemBase().webp({ quality: 92, effort: 6 }).toFile("public/images/brand/emblem.webp");
const emblemPng = await emblemBase().png({ compressionLevel: 9 }).toFile("public/images/brand/emblem.png");
meta.emblem = { width: emblemWebp.width, height: emblemWebp.height };
console.log(`emblem ${emblemWebp.width}x${emblemWebp.height} webp ${(emblemWebp.size / 1024).toFixed(0)} KB, png ${(emblemPng.size / 1024).toFixed(0)} KB`);
// Dark-theme twin: recolour dark parts to #f2f4ee, keep any lime parts lime, keep alpha.
const { data: eData, info: eInfo } = await emblemBase().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < eData.length; i += 4) {
  const r = eData[i];
  const g = eData[i + 1];
  const b = eData[i + 2];
  const a = eData[i + 3];
  if (a === 0) continue;
  const isLime = g > 150 && g > r * 1.2 && g > b * 2;
  if (!isLime) {
    eData[i] = 0xf2;
    eData[i + 1] = 0xf4;
    eData[i + 2] = 0xee;
  }
}
const darkEmblem = () => sharp(eData, { raw: eInfo });
const emblemDarkWebp = await darkEmblem().webp({ quality: 92, effort: 6 }).toFile("public/images/brand/emblem-dark.webp");
const emblemDarkPng = await darkEmblem().png({ compressionLevel: 9 }).toFile("public/images/brand/emblem-dark.png");
console.log(`emblem-dark ${emblemDarkWebp.width}x${emblemDarkWebp.height} webp ${(emblemDarkWebp.size / 1024).toFixed(0)} KB, png ${(emblemDarkPng.size / 1024).toFixed(0)} KB`);

// Favicons: scripts/brand.mjs.
const out = `// Generated by scripts/images.mjs. Do not edit.\nexport const images = ${JSON.stringify(meta, null, 2)} as const;\n`;
writeFileSync("src/content/images.ts", out);
