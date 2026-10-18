// Generates web-ready brand derivatives from the source files in /brand.
// Run with `node scripts/brand-assets.mjs` after the brand files change; outputs are committed.
// Uses sharp, which ships with Next.js.
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const brand = (f) => path.join(root, "brand", f);
const pub = (f) => path.join(root, "public", f);
const app = (f) => path.join(root, "app", f);

await mkdir(pub("brand"), { recursive: true });

// Bounding box of the opaque pixels in an RGBA image.
async function opaqueBox(input, region) {
  let img = sharp(input);
  if (region) img = img.extract(region);
  const { data, info } = await img.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let minX = info.width, minY = info.height, maxX = -1, maxY = -1;
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 128) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const ox = region?.left ?? 0, oy = region?.top ?? 0;
  return { left: minX + ox, top: minY + oy, width: maxX - minX + 1, height: maxY - minY + 1 };
}

// 1. Ink lockup (light backgrounds): the founder's transparent lockup, resized.
const lockupSrc = brand("logo_lockup_transparent.png");
const lockupMeta = await sharp(lockupSrc).metadata();
const H = 96; // 3x a 32px display height
const W = Math.round((lockupMeta.width / lockupMeta.height) * H);
await sharp(lockupSrc).resize({ height: H }).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(pub("brand/lockup-ink.png"));

// 2. Cream lockup (dark backgrounds): the same mark with the cream wordmark,
//    aligned to the text box of the original lockup.
const textBox = await opaqueBox(lockupSrc, { left: 380, top: 0, width: lockupMeta.width - 380, height: lockupMeta.height });
const wmCream = brand("wordmark-cream.png");
const wmBox = await opaqueBox(wmCream);
const wmTrim = await sharp(wmCream).extract(wmBox).resize({ width: textBox.width, height: textBox.height, fit: "fill" }).png().toBuffer();
const markOnly = await sharp(lockupSrc).extract({ left: 0, top: 0, width: 360, height: lockupMeta.height }).png().toBuffer();
const creamFull = await sharp({ create: { width: lockupMeta.width, height: lockupMeta.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: markOnly, left: 0, top: 0 }, { input: wmTrim, left: textBox.left, top: textBox.top }])
  .png()
  .toBuffer();
await sharp(creamFull).resize({ height: H }).png({ compressionLevel: 9, palette: true, quality: 90 }).toFile(pub("brand/lockup-cream.png"));

// 3. Icons rendered from the vector favicon.
const favSvg = await readFile(brand("favicon.svg"));
const png = (size) => sharp(favSvg, { density: 600 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();
await writeFile(pub("icon-192.png"), await png(192));
await writeFile(pub("icon-512.png"), await png(512));

// Maskable icon: brown full-bleed tile, mark inside the 80% safe zone.
const markSvg = await readFile(brand("mark.svg"));
const markInner = await sharp(markSvg, { density: 600 }).resize({ width: 330 }).png().toBuffer();
const innerMeta = await sharp(markInner).metadata();
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#55270e" } })
  .composite([{ input: markInner, left: Math.round((512 - innerMeta.width) / 2), top: Math.round((512 - innerMeta.height) / 2) }])
  .png({ compressionLevel: 9 })
  .toFile(pub("icon-maskable-512.png"));

// favicon.ico with PNG-encoded 16, 32 and 48px entries.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
const entries = [];
let offset = 6 + 16 * sizes.length;
sizes.forEach((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(images[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += images[i].length;
  entries.push(e);
});
await writeFile(app("favicon.ico"), Buffer.concat([header, ...entries, ...images]));

// 4. Vector icon and the brand's own apple-touch icon.
await copyFile(brand("favicon.svg"), app("icon.svg"));
await copyFile(brand("apple-touch-icon.png"), app("apple-icon.png"));

console.log(`Lockups ${W}x${H}; text box`, textBox, "; icons written.");

// 5. Nutin Technologies logo (parent company). The official file is black on white,
//    so derive a transparent matte from luminance and colour it ink or cream.
{
  const src = brand("nutin_logo_official.png");
  const { data, info } = await sharp(src).greyscale().raw().toBuffer({ resolveWithObject: true });
  const alpha = Buffer.alloc(info.width * info.height);
  let minX = info.width, minY = info.height, maxX = -1, maxY = -1;
  for (let i = 0; i < alpha.length; i++) {
    const a = Math.max(0, Math.min(255, Math.round(((235 - data[i]) / 205) * 255)));
    alpha[i] = a;
    if (a > 128) {
      const x = i % info.width, y = Math.floor(i / info.width);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  const pad = 4;
  const crop = { left: minX - pad, top: minY - pad, width: maxX - minX + 1 + pad * 2, height: maxY - minY + 1 + pad * 2 };
  const matte = await sharp(alpha, { raw: { width: info.width, height: info.height, channels: 1 } }).extract(crop).png().toBuffer();
  for (const [name, colour] of [["nutin-ink", "#000000"], ["nutin-cream", "#f9f0e0"]]) {
    const full = await sharp({ create: { width: crop.width, height: crop.height, channels: 3, background: colour } })
      .joinChannel(matte)
      .png()
      .toBuffer();
    await sharp(full)
      .resize({ height: 96 })
      .png({ compressionLevel: 9, palette: true, quality: 90 })
      .toFile(pub(`brand/${name}.png`));
  }
  console.log("Nutin logo crop", crop);
}
