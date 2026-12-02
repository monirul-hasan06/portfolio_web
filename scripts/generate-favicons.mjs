import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const svgPath = resolve(root, 'assets/images/favicon.svg');
const svg = await readFile(svgPath);

function render(size) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: size }
  });
  return resvg.render().asPng();
}

const favicon192 = render(192);
const apple180 = render(180);

await writeFile(resolve(root, 'assets/images/favicon.png'), favicon192);
await writeFile(resolve(root, 'assets/images/apple-touch-icon.png'), apple180);

console.log('Wrote favicon.png (192) and apple-touch-icon.png (180).');