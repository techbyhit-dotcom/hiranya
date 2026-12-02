import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const sourceRoot = path.join(root, "images");
const targetRoot = path.join(root, "public", "images");
const manifestPath = path.join(root, "lib", "generated", "images.json");

// Map raw source folder names -> clean group slugs used across the site.
const folderToGroup = {
  "invisible grill balcony": "invisible-grills",
  "invisible grill window": "invisible-grills-window",
  "safety nets balcony": "safety-nets",
  "children safety nets": "children-safety-nets",
  "pet safety nets": "pet-safety-nets",
  "duct area nets": "duct-area-nets",
  "mosquito nets": "mosquito-nets",
  "cloth hangers": "cloth-hangers",
  "cricket nets": "sports-nets",
  spikes: "bird-spikes",
};

const allowedExt = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);

function rmDir(dir) {
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
}

function main() {
  if (!fs.existsSync(sourceRoot)) {
    console.error("Source images folder not found:", sourceRoot);
    process.exit(1);
  }

  rmDir(targetRoot);
  fs.mkdirSync(targetRoot, { recursive: true });
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });

  const manifest = {};

  for (const [folderName, group] of Object.entries(folderToGroup)) {
    const srcDir = path.join(sourceRoot, folderName);
    if (!fs.existsSync(srcDir)) {
      console.warn("Skipping missing folder:", folderName);
      continue;
    }
    const outDir = path.join(targetRoot, group);
    fs.mkdirSync(outDir, { recursive: true });

    const files = fs
      .readdirSync(srcDir)
      .filter((f) => allowedExt.has(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    manifest[group] = manifest[group] || [];

    files.forEach((file, i) => {
      const ext = path.extname(file).toLowerCase();
      const outName = `${group}-${i + 1}${ext === ".jpeg" ? ".jpg" : ext}`;
      fs.copyFileSync(path.join(srcDir, file), path.join(outDir, outName));
      manifest[group].push(`/images/${group}/${outName}`);
    });

    console.log(`${group}: ${manifest[group].length} images`);
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log("Manifest written to", manifestPath);
}

main();
