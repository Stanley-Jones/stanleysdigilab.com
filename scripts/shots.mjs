// Screenshots of the built site: npm run build && node scripts/shots.mjs [outDir]
import puppeteer from 'puppeteer-core';
import { preview } from 'astro';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] || 'screenshots'; mkdirSync(out, { recursive: true });
const srv = await preview({ root: '.', server: { port: 4399 }, logLevel: 'error' });
const base = 'http://localhost:4399';
// One browser per worker: a background tab never finishes its screenshot
const launch = () => puppeteer.launch({ protocolTimeout: 20000, executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--no-proxy-server', '--disable-dev-shm-usage', '--disable-gpu'] });
const sizes = [[320, 568], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080], [844, 390]];
const pages = { home: '/', 'home-bg': '/bg/', project: '/work/noctis-aureum/', 'project-bg': '/bg/work/noctis-aureum/' };
const jobs = sizes.flatMap((s) => Object.entries(pages).map((p) => [s, p]));
const run = async () => { const b = await launch(); for (let j; (j = jobs.shift()); ) {
  const [[w, h], [name, path]] = j;
  const p = await b.newPage(); await p.setViewport({ width: w, height: h });
  p.on('pageerror', (e) => console.log('ERR', name, e.message));
  await p.goto(base + path, { waitUntil: 'networkidle0' });
  await p.evaluate(() => document.querySelectorAll('img[loading]').forEach((i) => (i.loading = 'eager')));
  await new Promise((r) => setTimeout(r, 700));
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (over > 0) console.log('OVERFLOW', name, w, over);
  await p.screenshot({ path: `${out}/${name}-${w}x${h}.png` });
  await p.screenshot({ path: `${out}/${name}-${w}x${h}-full.png`, fullPage: true });
  await p.close();
} await b.close(); };
try { await Promise.all([run(), run(), run(), run()]); } finally { await srv.stop(); }
process.exit();
