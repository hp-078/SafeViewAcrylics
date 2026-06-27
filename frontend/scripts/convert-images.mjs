/**
 * One-shot image converter: PNG/JPEG → WebP (with AVIF fallback attempt)
 * Run: node scripts/convert-images.mjs
 */
import sharp from 'sharp';
import { readdir, stat, mkdir, copyFile } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const imagesDir = join(__dirname, '..', 'public', 'images');
const backupDir = join(__dirname, '..', 'public', 'images-backup');

const QUALITY = {
  webp: 82,
};

async function run() {
  // Create backup
  await mkdir(backupDir, { recursive: true });
  const files = await readdir(imagesDir);

  for (const file of files) {
    const ext = extname(file).toLowerCase();
    if (!['.png', '.jpeg', '.jpg'].includes(ext)) continue;

    const srcPath = join(imagesDir, file);
    const destBase = basename(file, ext);
    const destPath = join(imagesDir, `${destBase}.webp`);
    const backupPath = join(backupDir, file);

    const srcStat = await stat(srcPath);
    console.log(`\nConverting: ${file} (${(srcStat.size / 1024).toFixed(0)} KB)`);

    // Backup original
    await copyFile(srcPath, backupPath);

    // Convert to WebP
    const info = await sharp(srcPath)
      .webp({ quality: QUALITY.webp, effort: 4 })
      .toFile(destPath);

    console.log(`  ✓ → ${destBase}.webp (${(info.size / 1024).toFixed(0)} KB, saved ${(100 - (info.size / srcStat.size) * 100).toFixed(0)}%)`);
  }

  console.log('\n✅ All images converted to WebP. Originals backed up to public/images-backup/');
}

run().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
