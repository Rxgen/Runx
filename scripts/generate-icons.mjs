/**
 * Builds RunX icons from runner+R+X artwork (full-bleed green circle).
 * Usage: node scripts/generate-icons.mjs [source.png]
 */
import { existsSync, readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const assets = join(root, 'assets');

const GREEN = { r: 92, g: 184, b: 92 }; // #5CB85C
const SPLASH_BG = '#F6FAF6';

const source =
  process.argv[2] || join(root, 'runx-icon-final-source.png');

if (!existsSync(source)) {
  console.error('Source not found:', source);
  process.exit(1);
}

/** Flatten to solid green — removes black/transparent corners from AI exports */
async function toLauncherIcon(input) {
  return sharp(input)
    .resize(1024, 1024, { fit: 'cover', position: 'centre' })
    .flatten({ background: GREEN })
    .png()
    .toBuffer();
}

async function main() {
  const buf = readFileSync(source);
  const launcher = await toLauncherIcon(buf);

  // Full circular icon (home screen + iOS)
  await sharp(launcher).toFile(join(assets, 'icon.png'));

  // Android adaptive — same full-bleed circle; backgroundColor in app.json = #5CB85C
  await sharp(launcher).toFile(join(assets, 'adaptive-icon.png'));

  // Splash — logo centred on app background
  const logoSize = 280;
  const logo = await sharp(buf)
    .resize(logoSize, logoSize, { fit: 'cover', position: 'centre' })
    .flatten({ background: GREEN })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: 1284,
      height: 2778,
      channels: 3,
      background: SPLASH_BG,
    },
  })
    .composite([{ input: logo, gravity: 'center' }])
    .png()
    .toFile(join(assets, 'splash.png'));

  console.log('Generated icon.png, adaptive-icon.png, splash.png from', source);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
