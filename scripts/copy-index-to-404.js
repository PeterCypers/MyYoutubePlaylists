// scripts/copy-index-to-404.js
import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const distDir = join(process.cwd(), 'dist');
const indexPath = join(distDir, 'index.html');
const notFoundPath = join(distDir, '404.html');

try {
  const indexHtml = readFileSync(indexPath, 'utf8');
  writeFileSync(notFoundPath, indexHtml, 'utf8');
  console.log('Copied index.html to 404.html');
} catch (err) {
  console.error('Failed to copy index.html to 404.html:', err);
  process.exit(1);
}
