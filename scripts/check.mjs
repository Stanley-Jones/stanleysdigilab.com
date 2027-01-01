// Behaviour checks on the built site: npm run build && npm run check:site
// On the live site: BASE=https://stanleysdigilab.com npm run check:site
import puppeteer from 'puppeteer-core';
import { preview } from 'astro';
import { readFileSync } from 'node:fs';
const live = process.env.BASE, base = live || 'http://localhost:4398';
const srv = live ? null : await preview({ root: '.', server: { port: 4398 }, logLevel: 'error' });
const proxy = live && process.env.HTTPS_PROXY ? '--proxy-server=' + process.env.HTTPS_PROXY : '--no-proxy-server';
const out = process.argv[2];
const b = await puppeteer.launch({ protocolTimeout: 20000, executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', proxy, '--disable-dev-shm-usage', '--disable-gpu'] });
const config = readFileSync('src/config.ts', 'utf8');
const indexable = /launch: true/.test(config) && /mailboxTested: true/.test(config);
let bad = 0;
const ok = (n, v, x = '') => { if (!v) bad++; console.log(v ? 'ok  ' : 'FAIL', n, x); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const open = async (path, w = 1440, h = 900, pre) => { const p = await b.newPage(); await p.setViewport({ width: w, height: h }); p.errs = []; p.reqs = []; p.on('pageerror', (e) => p.errs.push(e.message)); p.on('request', (r) => p.reqs.push(r.url())); await pre?.(p); await p.goto(base + path, { waitUntil: 'networkidle0' }); return p; };
try {
  const urls = ['/', '/bg/', '/work/noctis-aureum/', '/bg/work/noctis-aureum/'];
  const all = new Set();
  for (const u of urls) {
    const p = await open(u);
    const d = await p.evaluate(() => ({ lang: document.documentElement.lang, h1: document.querySelectorAll('h1').length, robots: document.querySelector('[name=robots]')?.content, canon: document.querySelector('[rel=canonical]').href, alts: document.querySelectorAll('[hreflang][rel=alternate]').length, hrefs: [...document.querySelectorAll('a[href]')].map((a) => a.href), noalt: [...document.querySelectorAll('img:not([alt])')].length, levels: [...document.querySelectorAll('h1,h2,h3')].map((h) => h.tagName).join(' ') }));
    d.hrefs.forEach((h) => all.add(h));
    ok('head ' + u, d.lang === (u.startsWith('/bg') ? 'bg' : 'en') && d.h1 === 1 && !!d.robots?.includes('noindex') !== indexable && d.canon === 'https://stanleysdigilab.com' + u && d.alts === 3 && !d.noalt, d.levels);
    ok('no external requests, no errors ' + u, p.reqs.every((r) => r.startsWith(base)) && !p.errs.length, p.errs.join());
    const camp = p.reqs.filter((r) => r.includes('Campaign'));
    ok('one campaign file at most ' + u, camp.length <= 1, camp.map((c) => c.split('/').pop()).join());
    await p.close();
  }
  for (const h of all) { if (!h.startsWith(base)) { ok('unexpected link', h.startsWith('mailto:'), h); continue; } const r = await fetch(h); const id = new URL(h).hash.slice(1); const t = await r.text(); ok('link ' + h.slice(base.length), r.ok && (!id || t.includes(`id="${id}"`))); }
  ok('404', (await fetch(base + '/nope/')).status === 404);
  const map = await (await fetch(base + '/sitemap.xml')).text(), listed = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((x) => x[1]).sort().join();
  ok('sitemap', listed === (indexable ? urls.map((u) => 'https://stanleysdigilab.com' + u).sort().join() : ''), listed);
  ok('robots.txt', (await (await fetch(base + '/robots.txt')).text()).includes('Sitemap: https://stanleysdigilab.com/sitemap.xml'));

  // Logo F1: size, clear space and nothing overlapping, at every width, on every page
  const logoPage = await b.newPage(), failed = [];
  logoPage.on('response', (r) => r.status() >= 400 && failed.push(r.url()));
  for (const w of [320, 390, 768, 959, 960, 1024, 1440, 1920]) {
    await logoPage.setViewport({ width: w, height: 900 });
    const wrong = [];
    for (const u of urls) {
      await logoPage.goto(base + u, { waitUntil: 'load' });
      wrong.push(...await logoPage.evaluate((w, u) => {
        const out = [], box = (e) => e.getBoundingClientRect(), seen = (e) => e.offsetParent !== null;
        const marks = [...document.querySelectorAll('.sdl-brand')].filter(seen);
        if (marks.length !== 2) out.push('visible marks ' + marks.length);
        for (const a of marks) {
          const i = a.firstElementChild, r = box(i);
          if (!i.naturalWidth || Math.abs(r.width / r.height - 628.9091 / 105) > 0.05) out.push('ratio');
          if (box(a).height < 44 || a.textContent.trim()) out.push('target or repeated name');
          if (a.pathname !== (document.documentElement.lang === 'bg' ? '/bg/' : '/')) out.push('home link');
        }
        const dark = !u.includes('work'), src = marks[0].firstElementChild.src;
        if (!src.endsWith(dark ? 'champagne.svg' : 'ink.svg') || !marks[1].firstElementChild.src.endsWith('champagne.svg')) out.push('variant');
        const h = box(marks[0].firstElementChild);
        if (w === 1440 && (Math.round(h.width) !== 259 || Math.round(h.height) !== 43 || Math.round(h.left) !== 64)) out.push('1440 size ' + [h.width, h.height, h.left]);
        if (w === 390 && (Math.round(h.width) !== 203 || Math.round(h.height) !== 34 || Math.round(h.left) !== 22)) out.push('390 size ' + [h.width, h.height, h.left]);
        for (const bar of ['.head', '.foot']) {
          const items = [...document.querySelectorAll(`${bar} > .sdl-brand, ${bar} .nav a, ${bar} .langs, ${bar} .start, ${bar} .burger, ${bar} .to-top`)].filter(seen);
          items.forEach((a, n) => items.slice(n + 1).forEach((c) => {
            const p = box(a), q = box(c), gap = Math.max(q.left - p.right, p.left - q.right), row = p.top < q.bottom && q.top < p.bottom;
            if (row && gap < (a.matches('.sdl-brand') ? 16 : 4)) out.push(`${bar} gap ${Math.round(gap)} ${a.className || a.textContent}/${c.className || c.textContent}`);
          }));
        }
        if (document.documentElement.scrollWidth > innerWidth) out.push('overflow');
        return out.map((o) => u + ' ' + o);
      }, w, u));
    }
    ok('logo ' + w, !wrong.length, wrong.join(' | '));
  }
  ok('no missing files', !failed.length, failed.join());
  await logoPage.close();
  for (const f of ['favicon.ico', 'favicon-32.png', 'favicon-16.png', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) ok('icon ' + f, (await fetch(base + '/' + f)).ok);
  ok('the temporary mark is gone', (await fetch(base + '/media/SDL-Mark-Ivory.webp')).status === 404);
  for (const js of [true, false]) {
    const k = await open('/bg/work/noctis-aureum/', 1440, 900, (p) => p.setJavaScriptEnabled(js));
    await k.keyboard.press('Tab'); await k.keyboard.press('Tab');
    await Promise.all([k.waitForNavigation(), k.keyboard.press('Enter')]);
    ok('logo by Tab and Enter, JS ' + js, k.url() === base + '/bg/', k.url()); await k.close();
  }
  { const k = await open('/nope/', 390, 844); ok('logo on 404', await k.$eval('.sdl-brand', (a) => a.pathname === '/' && a.firstElementChild.naturalWidth > 0)); if (out) await k.screenshot({ path: out + '/404.png' }); await k.close(); }

  let p = await open('/#services');
  await p.click('.head [hreflang=bg]'); await wait(500);
  ok('language keeps the fragment', p.url() === base + '/bg/#services', p.url());
  await p.close();

  p = await open('/', 390, 844);
  await p.focus('[data-menu-open]'); await p.keyboard.press('Enter'); await wait(100);
  ok('menu opens, with its logo', await p.$eval('#menu', (m) => m.open && m.querySelector('.sdl-brand img').naturalWidth > 0 && m.querySelector('.sdl-brand img').src.endsWith('champagne.svg')));
  if (out) await p.screenshot({ path: out + '/menu.png' });
  await p.keyboard.press('Escape'); await wait(100);
  ok('Escape closes, focus returns', await p.evaluate(() => !document.querySelector('#menu').open && document.activeElement.hasAttribute('data-menu-open')));
  await p.click('[data-menu-open]'); await p.click('#menu a[href="/#studio"]'); await wait(900);
  ok('menu link closes and scrolls', await p.evaluate(() => !document.querySelector('#menu').open && scrollY > 300));
  const small = await p.evaluate(() => [...document.querySelectorAll('a,button')].filter((e) => e.offsetParent && !e.matches('.skip')).filter((e) => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).map((e) => e.textContent.trim() + e.className));
  ok('targets 44px', !small.length, small.join('|'));
  await p.close();

  // Contact: one mail link with a localized subject, and the address to copy
  await b.defaultBrowserContext().overridePermissions(base, ['clipboard-read', 'clipboard-write', 'clipboard-sanitized-write']);
  const email = config.match(/contactEmail: '([^']*)'/)[1];
  for (const u of urls) for (const w of [320, 1440]) {
    const bg = u.startsWith('/bg'), c = await open(u, w, 800);
    const v = await c.evaluate(() => ({ href: [...document.querySelectorAll('a[href^=mailto]')].map((a) => a.href), cta: document.querySelector('.contact-link').textContent.trim(), shown: document.querySelector('[data-email]').textContent, before: document.querySelector('[data-copy]').textContent }));
    await c.bringToFront(); await c.focus('[data-copy]'); await c.keyboard.press('Enter'); await wait(150);
    const a = await c.evaluate(async () => ({ clip: await navigator.clipboard.readText(), now: document.querySelector('[data-copy]').textContent, said: document.querySelector('.address [role=status]').textContent, over: document.documentElement.scrollWidth - innerWidth }));
    ok(`contact ${u} ${w}`, v.href.length === 1 && decodeURIComponent(v.href[0]) === `mailto:${email}?subject=${bg ? 'Запитване за проект' : 'Project enquiry'}` && v.cta === (bg ? 'Изпратете задание' : 'Send a brief') && v.shown === email && a.clip === email && a.now === (bg ? 'Копирано' : 'Copied') && a.said === a.now && a.over <= 0, JSON.stringify(v.href));
    if (out) await (await c.$('.ink')).screenshot({ path: `${out}/contact${bg ? '-bg' : ''}-${w}.png` });
    if (w === 320) { await wait(2000); ok('label returns', (await c.$eval('[data-copy]', (e) => e.textContent)) === v.before); }
    await c.close();
  }

  p = await open('/bg/work/noctis-aureum/');
  const st = () => p.evaluate(() => ({ n: document.querySelectorAll('[data-stage] img').length, src: document.querySelector('[data-stage] img:last-child').src.split('/').pop(), alt: document.querySelector('[data-stage] img:last-child').alt, a: document.querySelector('[data-answer]').textContent, on: [...document.querySelectorAll('.picks [aria-pressed=true]')].map((x) => x.textContent.trim()).join() }));
  await p.focus('.picks button:nth-child(2)'); await p.keyboard.press('Enter'); await wait(700);
  let s = await st(); ok('Enter picks Form', s.n === 1 && s.src === 'M01-Front.webp' && s.on === 'Форма' && s.a.startsWith('Правоъг'), JSON.stringify(s));
  if (out) await p.screenshot({ path: out + '/form.png' });
  await p.keyboard.press('Tab'); await p.keyboard.press('Space'); await wait(700);
  s = await st(); ok('Space picks Metal', s.src === 'M04-Metal.webp' && s.on === 'Метал');
  if (out) await p.screenshot({ path: out + '/metal.png' });
  await p.evaluate(() => { const b = document.querySelectorAll('.picks button'); [0, 1, 2, 3, 0, 3].forEach((i) => b[i].click()); }); await wait(900);
  s = await st(); ok('last of quick clicks wins', s.n === 1 && s.src === 'M04-Glass.webp' && s.on === 'Стъкло' && s.a.startsWith('Светлината'));
  if (out) await p.screenshot({ path: out + '/glass.png' });
  await p.setViewport({ width: 390, height: 844 }); await wait(200);
  ok('choice survives rotation', (await st()).on === 'Стъкло');
  await p.close();

  p = await open('/work/noctis-aureum/', 1440, 900, (p) => p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]));
  await p.click('.picks button:nth-child(3)'); await wait(150);
  ok('reduced motion: swaps without animation', await p.evaluate(() => document.getAnimations().length === 0 && document.querySelectorAll('[data-stage] img').length === 1 && getComputedStyle(document.documentElement).scrollBehavior === 'auto'));
  await p.close();

  for (const [w, h] of [[390, 844], [1440, 900]]) {
    p = await open('/work/noctis-aureum/', w, h, (p) => p.setJavaScriptEnabled(false));
    const v = await p.evaluate(() => ({ figs: [...document.querySelectorAll('.rest figure')].filter((f) => f.offsetHeight).length, nav: document.querySelector('.head .nav').offsetHeight > 0, picks: document.querySelector('.picks').offsetHeight, over: document.documentElement.scrollWidth - innerWidth }));
    ok('no JS ' + w, v.figs === 3 && v.nav && !v.picks && v.over <= 0, JSON.stringify(v));
    await p.close();
  }
  p = await open('/bg/', 390, 844, (p) => p.setJavaScriptEnabled(false)); if (out) await p.screenshot({ path: out + '/nojs.png' }); await p.close();

  // 200% zoom of 1440x900, and doubled text size
  p = await open('/bg/', 720, 450); ok('200% zoom', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); if (out) await p.screenshot({ path: out + '/zoom.png' }); await p.close();

  for (const u of ['/', '/work/noctis-aureum/']) {
    p = await open(u, 390, 844, async (p) => {
      const c = await p.createCDPSession(); await c.send('Network.enable'); await c.send('Network.setCacheDisabled', { cacheDisabled: true });
      await c.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 75e4 / 8 });
      await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await p.evaluateOnNewDocument(() => { window.m = { cls: 0 }; new PerformanceObserver((l) => l.getEntries().forEach((e) => { m.lcp = Math.round(e.startTime); m.el = e.element?.tagName; })).observe({ type: 'largest-contentful-paint', buffered: true }); new PerformanceObserver((l) => l.getEntries().forEach((e) => (m.cls += e.value))).observe({ type: 'layout-shift', buffered: true }); });
    });
    const m = await p.evaluate(() => window.m);
    ok('slow phone ' + u, m.lcp < 2500 && m.cls < 0.1, JSON.stringify(m)); await p.close();
  }
} finally { await b.close(); await srv?.stop(); }
console.log(bad ? bad + ' failed' : 'all passed'); process.exit(bad ? 1 : 0);
