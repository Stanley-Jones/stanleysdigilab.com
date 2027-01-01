import { site, indexable } from '../config';
import { published } from '../data/projects';

/** Every page in both languages. Empty while the site is hidden from search engines. */
export const GET = () => {
  const paths = indexable ? ['/', ...published.map((p) => `/work/${p.slug}/`)] : [];
  const urls = paths.flatMap((path) => {
    const en = site.url + path, bg = `${site.url}/bg${path}`;
    const alternates = [['en', en], ['bg', bg], ['x-default', en]]
      .map(([lang, href]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`).join('');
    return [en, bg].map((loc) => `<url><loc>${loc}</loc>${alternates}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
