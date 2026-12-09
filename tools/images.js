'use strict';

// Generate WebP versions of the project photos for faster page loads.
// The JPG originals stay in place for social sharing images and as a fallback.

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ROOT = path.resolve(__dirname, '..');
const ASSETS = path.join(ROOT, 'assets');

async function main() {
  const files = fs.readdirSync(ASSETS).filter((name) => /\.(jpe?g|png)$/i.test(name));
  for (const name of files) {
    if (name === 'logo.png') continue; // favicon and small logo stay PNG
    const input = path.join(ASSETS, name);
    const output = path.join(ASSETS, name.replace(/\.(jpe?g|png)$/i, '.webp'));
    const info = await sharp(input)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(output);
    const from = (fs.statSync(input).size / 1024).toFixed(0);
    const to = (info.size / 1024).toFixed(0);
    console.log(`${name} -> ${path.basename(output)} (${from} KB -> ${to} KB, ${info.width}x${info.height})`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
