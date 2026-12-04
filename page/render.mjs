// Captures page/front.html as the 1024 x 1024 entry.png using headless Edge (or any Chromium; set BROWSER),
// then writes out/at-300.png, the same frame shrunk to 300 px, to check what survives at judge size.
// Usage: node page/render.mjs
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const browser = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!browser) {
  console.error('Set BROWSER to a Chromium-family browser; none was found.');
  process.exit(1);
}

function shoot(url, size, file) {
  // Device scale is pinned to 1 so Windows display scaling cannot change the frame;
  // the virtual-time budget lets the page script lay out every story before the shot.
  const res = spawnSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=${size},${size}`, '--virtual-time-budget=4000', `--screenshot=${file}`, url,
  ], { stdio: 'ignore' });
  if (res.status !== 0 || !existsSync(file)) throw new Error(`could not capture ${url}`);
  console.log(`${file}  ${statSync(file).size} bytes`);
}

mkdirSync(resolve(root, 'out'), { recursive: true });
shoot(pathToFileURL(resolve(root, 'page/front.html')).href, 1024, resolve(root, 'entry.png'));
const small = resolve(root, 'out/small.html');
writeFileSync(small, '<!doctype html><body style="margin:0;overflow:hidden"><img src="../entry.png" width="300" height="300" style="display:block"></body>');
shoot(pathToFileURL(small).href, 300, resolve(root, 'out/at-300.png'));
