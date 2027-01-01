// Copies dist/ to dist-preview/ with relative addresses, so that it opens without a server.
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative } from 'node:path/posix';
const out = 'dist-preview/';
rmSync(out, { recursive: true, force: true });
cpSync('dist', out, { recursive: true });
for (const f of readdirSync(out, { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const rel = (url) => {
    const [, path, hash = ''] = url.match(/^([^#]*)(#.*)?$/);
    const target = path.slice(1) + (path.endsWith('/') ? 'index.html' : '');
    return target === f && hash ? hash : (relative(dirname(f), target) || target) + hash;
  };
  const html = readFileSync(out + f, 'utf8')
    .replace(/((?:href|src|srcset|data-src)=")(\/[^"]*)/g, (_, a, u) => a + rel(u))
    .replace(/url\((["']?)(\/[^)"']*)/g, (_, q, u) => 'url(' + q + rel(u))
    .replace('</title>', '</title><meta name="claude:search" content="Private preview of a bilingual creative studio portfolio website: a dark hero with a black perfume bottle and gold light, a studio introduction, services, contact and one project page with a picture switcher.">');
  writeFileSync(out + f, html);
}
