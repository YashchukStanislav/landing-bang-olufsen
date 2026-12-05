import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const INPUT_DIR = 'raw-images';
const OUTPUT_DIR = 'src/assets/images';

fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const files = fs.readdirSync(INPUT_DIR).filter((file) => /\.(webp|jpe?g|png)$/i.test(file));

for (const file of files) {
  const { name } = path.parse(file);
  const inputPath = path.join(INPUT_DIR, file);
  const isDesktopBanner = name === 'hero-desktop' || name === 'about-desktop';
  const widths = isDesktopBanner ? [744, 1260] : [400, 800];

  for (const width of widths) {
    const pipeline = sharp(inputPath).resize({ width, withoutEnlargement: false });

    await pipeline
      .clone()
      .avif({ quality: 65 })
      .toFile(path.join(OUTPUT_DIR, `${name}-${width}.avif`));
    await pipeline
      .clone()
      .webp({ quality: 80 })
      .toFile(path.join(OUTPUT_DIR, `${name}-${width}.webp`));
    await pipeline
      .clone()
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 82 })
      .toFile(path.join(OUTPUT_DIR, `${name}-${width}.jpg`));
  }
}

console.log(`Оптимізовано ${files.length} зображень у ${OUTPUT_DIR}`);
