/**
 * Regenerates every PWA icon size from public/images/logo.png.
 *
 * Run this any time the client replaces their logo:
 *   npm run generate:icons
 *
 * Requires `sharp` (already in devDependencies — `npm install` covers it).
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC_LOGO = path.resolve("public/images/logo.png");
const OUT_DIR = path.resolve("public/icons");
const PINE = "#0F3D3E";

async function ensureOutDir() {
  await mkdir(OUT_DIR, { recursive: true });
}

/** Regular "any" purpose icon: logo scaled to fill the canvas. */
async function makeStandardIcon(size, filename) {
  await sharp(SRC_LOGO)
    .resize(size, size, { fit: "cover" })
    .png()
    .toFile(path.join(OUT_DIR, filename));
}

/** Maskable icon: logo padded into a safe zone so OS masking doesn't crop it. */
async function makeMaskableIcon(size, filename) {
  const contentSize = Math.round(size * 0.6);
  const padding = Math.round((size - contentSize) / 2);

  const logoBuffer = await sharp(SRC_LOGO).resize(contentSize, contentSize, { fit: "contain" }).toBuffer();

  await sharp({
    create: { width: size, height: size, channels: 4, background: PINE },
  })
    .composite([{ input: logoBuffer, top: padding, left: padding }])
    .png()
    .toFile(path.join(OUT_DIR, filename));
}

/** Apple touch icon: opaque background, no transparency (iOS requirement). */
async function makeAppleTouchIcon() {
  const size = 180;
  const contentSize = Math.round(size * 0.68);
  const padding = Math.round((size - contentSize) / 2);

  const logoBuffer = await sharp(SRC_LOGO).resize(contentSize, contentSize, { fit: "contain" }).toBuffer();

  await sharp({
    create: { width: size, height: size, channels: 3, background: PINE },
  })
    .composite([{ input: logoBuffer, top: padding, left: padding }])
    .flatten({ background: PINE })
    .png()
    .toFile(path.join(OUT_DIR, "apple-touch-icon.png"));
}

async function main() {
  await ensureOutDir();
  await makeStandardIcon(192, "icon-192.png");
  await makeStandardIcon(512, "icon-512.png");
  await makeMaskableIcon(192, "icon-maskable-192.png");
  await makeMaskableIcon(512, "icon-maskable-512.png");
  await makeAppleTouchIcon();
  await sharp(SRC_LOGO).resize(32, 32).png().toFile(path.join(OUT_DIR, "favicon-32x32.png"));
  await sharp(SRC_LOGO).resize(16, 16).png().toFile(path.join(OUT_DIR, "favicon-16x16.png"));
  console.log("✔ Icons regenerated in public/icons/ from public/images/logo.png");
}

main().catch((err) => {
  console.error("Icon generation failed:", err);
  process.exit(1);
});
