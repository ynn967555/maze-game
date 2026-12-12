// Renders game/index.html in headless Chrome, plays it, and saves real screenshots.
import { mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
mkdirSync(join(root, 'screenshots'), { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1280,720'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
page.on('pageerror', (e) => { throw e; });
await page.goto(pathToFileURL(join(root, 'game', 'index.html')).href, { waitUntil: 'load' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function shot(name) {
  await sleep(350);
  const path = join(root, 'screenshots', name);
  await page.screenshot({ path, type: 'png' });
  const size = statSync(path).size;
  console.log(name, size);
  if (size > 262144) throw new Error(name + ' exceeds 256 KiB: ' + size);
}
async function playTo(target, maxSteps = 10000) {
  const dirs = await page.evaluate((t) => {
    const s = window.NEON_CARTOGRAPHER.state();
    const D = [[0,-1],[1,0],[0,1],[-1,0]];
    const q = [[s.player.x, s.player.y]], prev = new Map([[s.player.x+','+s.player.y, null]]);
    while (q.length) {
      const [x,y] = q.shift();
      if (x === t.x && y === t.y) break;
      D.forEach(([dx,dy],d) => {
        const nx=x+dx, ny=y+dy, k=nx+','+ny;
        if (nx<0||ny<0||nx>=25||ny>=17||prev.has(k)||s.cells[y][x].w[d]) return;
        prev.set(k,[x,y]); q.push([nx,ny]);
      });
    }
    const path=[]; let cur=[t.x,t.y];
    while (cur && !(cur[0]===s.player.x&&cur[1]===s.player.y)) {
      const p=prev.get(cur[0]+','+cur[1]); if(!p) return [];
      path.unshift([cur[0]-p[0],cur[1]-p[1]]); cur=p;
    }
    return path;
  }, target);
  for (const [dx,dy] of dirs.slice(0, maxSteps)) {
    await page.evaluate(([x,y]) => window.NEON_CARTOGRAPHER.move(x,y), [dx,dy]);
    await sleep(18);
  }
  return dirs.length;
}
await sleep(900);
await shot('01-start.png');
let state = await page.evaluate(() => window.NEON_CARTOGRAPHER.state());
await playTo(state.shards[0]);
await shot('02-exploring.png');
state = await page.evaluate(() => window.NEON_CARTOGRAPHER.state());
for (const shard of state.shards.filter((s) => !s.taken)) await playTo(shard);
await shot('03-shards-found.png');
state = await page.evaluate(() => window.NEON_CARTOGRAPHER.state());
await playTo(state.exit);
state = await page.evaluate(() => window.NEON_CARTOGRAPHER.state());
console.log('final state', JSON.stringify({steps:state.steps,found:state.found,won:state.won,explored:state.explored.length}));
if (!state.won) throw new Error('scripted play did not win');
await shot('04-level-complete.png');
await browser.close();
