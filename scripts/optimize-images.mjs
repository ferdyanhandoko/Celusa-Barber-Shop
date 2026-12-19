import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const masters = path.join(root, '_masters');
const outDir = path.join(root, 'public', 'media');
fs.mkdirSync(outDir, { recursive: true });

const manifest = {
  'hero-poster': [1344, 1920],
  'hero-poster-mobile': [640, 895],
  'tools-flatlay': [800, 1248],
  'interior-detail': [640, 895],
  'craft-consult': [640, 895],
  'craft-cut': [640, 895],
  'craft-detail': [640, 895],
  'craft-finish': [640, 895],
  'look-crop': [640, 895],
  'look-slick': [640, 895],
  'look-fade': [640, 895],
  'look-beard': [640, 895],
  'look-statement': [640, 895],
  'transform-before': [640, 895],
  'transform-after': [640, 895],
  'barber-02': [640, 864],
  'barber-03': [640, 864],
  'barber-04': [640, 864],
};

for (const [name, widths] of Object.entries(manifest)) {
  const input = path.join(masters, `${name}.jpeg`);
  if (!fs.existsSync(input)) {
    console.error(`Missing master: ${name}.jpeg`);
    process.exitCode = 1;
    continue;
  }
  const meta = await sharp(input).metadata();
  for (const w of widths) {
    const resized = sharp(input).resize({ width: w, withoutEnlargement: false, kernel: 'lanczos3' });
    await resized.clone().avif({ quality: 52, effort: 5 }).toFile(path.join(outDir, `${name}-${w}.avif`));
    await resized.clone().webp({ quality: 78, effort: 4 }).toFile(path.join(outDir, `${name}-${w}.webp`));
    console.log(`${name}-${w} (from ${meta.width}x${meta.height})`);
  }
}
