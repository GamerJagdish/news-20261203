// The World on Thursday 3 December 2026: one picture of the day's world news.
// The front page is drawn as HTML + SVG in page/front.html and captured ahead of time into entry.png
// (node page/render.mjs). The contest runs this program with no network and no browser, so all it does
// is check the stored PNG against the file rules and write the same bytes to the output folder.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LIMIT_BYTES = 1_048_576;
const LIMIT_SIDE = 1024;
const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function faults(png: Buffer): string[] {
  const found: string[] = [];
  if (!SIGNATURE.every((byte, i) => png[i] === byte)) found.push('no PNG signature');
  if (png.length > LIMIT_BYTES) found.push(`${png.length} bytes is over the 1 MiB limit`);
  if (png.length >= 24) {
    const w = png.readUInt32BE(16);
    const h = png.readUInt32BE(20);
    if (w > LIMIT_SIDE || h > LIMIT_SIDE) found.push(`${w}x${h} is larger than ${LIMIT_SIDE}x${LIMIT_SIDE}`);
  }
  if (png.toString('latin1', png.length - 8, png.length - 4) !== 'IEND') found.push('the file does not end in an IEND chunk');
  return found;
}

const png = readFileSync(new URL('./entry.png', import.meta.url));
const problems = faults(png);
if (problems.length) {
  console.error(`entry.png rejected: ${problems.join('; ')}`);
  process.exit(1);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.png'), png);
console.log(`entry.png -> ${dir} (${png.length} bytes)`);
