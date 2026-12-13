'use strict';

// Generate responsive WebP variants for the content photos.
// Originals stay in place for social images and as the largest srcset entry.

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');
const WIDTHS = [480, 800, 1200];

async function main() {
  const files = fs
    .readdirSync(ASSETS)
    .filter((name) => name.endsWith('.webp') && !/-\d+w?\.webp$/.test(name));

  for (const name of files) {
    const input = path.join(ASSETS, name);
    const metadata = await sharp(input).metadata();
    if (!metadata.width || metadata.width <= WIDTHS[0]) continue;

    for (const width of WIDTHS) {
      if (width >= metadata.width) continue;
      const output = path.join(
        ASSETS,
        `${path.basename(name, '.webp')}-${width}.webp`
      );
      const info = await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 72, effort: 5 })
        .toFile(output);
      console.log(
        `${name} -> ${path.basename(output)} ` +
          `(${Math.round(info.size / 1024)} KB, ${info.width}x${info.height})`
      );
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
