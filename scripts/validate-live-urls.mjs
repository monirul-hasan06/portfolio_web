import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../assets/js/app.js', import.meta.url), 'utf8');
const start = source.indexOf('const projects = [');
const end = source.indexOf('const root =', start);
const projects = vm.runInNewContext(`${source.slice(start, end)}; projects`);

const lives = projects.filter((p) => p.live).map((p) => ({ id: p.id, url: p.live }));
const errors = [];
const warned = [];

for (const { id, url } of lives) {
  try {
    let response = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    if (response.status === 405) response = await fetch(url, { method: 'GET', redirect: 'follow' });
    if ([401, 403, 429, 999].includes(response.status)) {
      warned.push(`${id}: ${url} (${response.status}, blocked automated check)`);
    } else if (!response.ok) {
      errors.push(`${id}: ${url} returned ${response.status}`);
    }
  } catch (error) {
    errors.push(`${id}: ${url} (${error.message})`);
  }
}

if (warned.length) {
  console.warn(`Live URLs blocked automated checks:\n${warned.map((line) => `- ${line}`).join('\n')}`);
}

if (errors.length) {
  console.error(errors.map((line) => `- ${line}`).join('\n'));
  process.exit(1);
}

console.log(`Validated ${lives.length} live project URL(s).`);