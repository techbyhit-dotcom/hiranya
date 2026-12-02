/**
 * Trims empty padding from logo.png so it displays larger in the header.
 * Uses sharp (bundled with Next.js).
 */
import sharp from "sharp";
import { rename, copyFile } from "fs/promises";
import path from "path";

const root = path.resolve("public");
const src = path.join(root, "logo.png");
const backup = path.join(root, "logo-original.png");
const out = path.join(root, "logo.png");

async function main() {
  await copyFile(src, backup);

  const trimmed = await sharp(src)
    .trim({ threshold: 20, background: { r: 253, g: 249, b: 243 } })
    .png({ quality: 100 })
    .toBuffer();

  const meta = await sharp(trimmed).metadata();
  console.log(`Trimmed: ${meta.width}x${meta.height}`);

  // Header-optimized: taller display asset
  await sharp(trimmed)
    .resize({ height: 96, withoutEnlargement: false })
    .png()
    .toFile(out);

  await sharp(trimmed).png().toFile(path.join(root, "logo-full.png"));

  const final = await sharp(out).metadata();
  console.log(`Saved logo.png: ${final.width}x${final.height}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
