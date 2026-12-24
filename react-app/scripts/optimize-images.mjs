import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(appRoot, 'src', 'assets', 'Images');
const outputRoot = path.join(appRoot, 'src', 'assets', 'optimized');

await mkdir(outputRoot, { recursive: true });

const entries = await readdir(sourceRoot, { withFileTypes: true });
for (const entry of entries) {
  if (!entry.isFile()) continue;
  const extension = path.extname(entry.name).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(extension)) continue;

  const sourcePath = path.join(sourceRoot, entry.name);
  const outputName = `${path.basename(entry.name, path.extname(entry.name))}.webp`;
  const outputPath = path.join(outputRoot, outputName);

  await sharp(sourcePath)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(outputPath);
}

