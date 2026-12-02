import { readFile } from 'node:fs/promises';
import { access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const source = await readFile(resolve(root, 'assets/js/app.js'), 'utf8');
const start = source.indexOf('const galleryPhotos = [');
const end = source.indexOf('const root =', start);

if (start === -1 || end === -1) {
  throw new Error('Could not locate galleryPhotos in assets/js/app.js');
}

const galleryPhotos = vm.runInNewContext(`${source.slice(start, end)}; galleryPhotos`);
const ids = new Set();
const errors = [];

for (const photo of galleryPhotos) {
  if (!photo.id || ids.has(photo.id)) errors.push(`duplicate or missing gallery id: ${photo.id || '(missing)'}`);
  ids.add(photo.id);
  for (const field of ['src', 'width', 'height', 'eyebrow', 'title', 'alt']) {
    if (!photo[field]) errors.push(`${photo.id || '(unknown)'} is missing ${field}`);
  }
  if (photo.src && !photo.src.startsWith('assets/images/')) {
    errors.push(`${photo.id} must reference assets/images/`);
  }
  if (photo.src) {
    try {
      await access(resolve(root, photo.src));
    } catch {
      errors.push(`${photo.id} missing image: ${photo.src}`);
    }
  }
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exit(1);
}

console.log(`Validated ${galleryPhotos.length} gallery photo(s).`);