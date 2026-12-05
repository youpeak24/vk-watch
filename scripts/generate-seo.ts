/**
 * Writes apps/web/public/robots.txt and sitemap.xml.
 *   npm run seo
 *
 * The website address comes from apps/web/site.config.json.
 * A SITE_URL environment variable overrides it (e.g. for a staging copy).
 *
 * Pages come from apps/web/src/data/catalogue.json.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = resolve(__dirname, '..');
const publicDir = join(root, 'apps', 'web', 'public');

/* ------------------------------ Site address ------------------------------ */
function toOrigin(value: string): string {
  const text = value.trim();
  const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  if (url.pathname !== '/' || url.search || url.hash) {
    throw new Error(`SITE_URL must be just the domain, e.g. https://www.your-domain.com (got "${value}")`);
  }
  return url.origin;
}

function resolveSiteUrl(): string {
  const config = JSON.parse(readFileSync(join(root, 'apps', 'web', 'site.config.json'), 'utf8'));
  const value = process.env.SITE_URL?.trim() || String(config.siteUrl ?? '').trim();
  if (!value) throw new Error('Set "siteUrl" in apps/web/site.config.json');
  return toOrigin(value);
}

/* --------------------------------- Content -------------------------------- */
interface Item {
  slug: string;
  name: string;
  images: string[];
  updated?: Date;
}
interface Content {
  collections: Item[];
  products: Array<Item & { collection?: string }>;
  articles: Item[];
}

function readCatalogue(): Content {
  const data = JSON.parse(readFileSync(join(root, 'apps', 'web', 'src', 'data', 'catalogue.json'), 'utf8'));
  return {
    collections: data.collections.map((c: any) => ({ slug: c.slug, name: c.name, images: [c.heroImage] })),
    products: data.products.map((p: any) => ({
      slug: p.slug,
      name: p.title,
      collection: p.collectionSlug,
      images: [p.primaryImage, ...p.galleryImages],
    })),
    articles: data.journal.map((a: any) => ({ slug: a.slug, name: a.title, images: [a.coverImage] })),
  };
}

/* ----------------------------------- XML ---------------------------------- */
const escapeXml = (s: string) =>
  s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!);

// "--" is not allowed inside an XML comment
const comment = (text: string, indent = '  ') => `${indent}<!-- ${text.replace(/-{2,}/g, '-')} -->`;

function buildSitemap(site: string, content: Content): { xml: string; count: number } {
  let count = 0;
  const absolute = (path: string) => (/^https?:\/\//i.test(path) ? path : `${site}${path.startsWith('/') ? '' : '/'}${path}`);

  const entry = (
    path: string,
    priority: string,
    changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly',
    extra: { updated?: Date; images?: string[] } = {}
  ) => {
    count++;
    const images = [...new Set((extra.images ?? []).filter(Boolean))];
    return [
      '  <url>',
      `    <loc>${escapeXml(absolute(path))}</loc>`,
      extra.updated ? `    <lastmod>${extra.updated.toISOString().slice(0, 10)}</lastmod>` : '',
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      ...images.map((src) => `    <image:image>\n      <image:loc>${escapeXml(absolute(src))}</image:loc>\n    </image:image>`),
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const slugPath = (base: string, slug: string) => `${base}/${encodeURIComponent(slug)}`;
  const watch = (p: Content['products'][number]) =>
    entry(slugPath('/watch', p.slug), '0.8', 'weekly', { updated: p.updated, images: p.images });

  const out: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    '',
    comment('1. HOME'),
    entry('/', '1.0', 'daily'),
    '',
    comment('2. WATCHES'),
    entry('/shop', '0.9', 'daily'),
    ...['/men', '/women', '/unisex', '/new-arrivals', '/limited-edition'].map((p) =>
      entry(p, '0.8', 'weekly')
    ),
    '',
    comment('3. COLLECTIONS and their watches'),
    entry('/collections', '0.8', 'weekly'),
  ];

  const listed = new Set<string>();
  for (const c of content.collections) {
    out.push('', comment(`3 > ${c.name}`));
    out.push(entry(slugPath('/collections', c.slug), '0.7', 'weekly', { updated: c.updated, images: c.images }));
    for (const p of content.products.filter((x) => x.collection === c.slug)) {
      listed.add(p.slug);
      out.push(watch(p));
    }
  }

  const others = content.products.filter((p) => !listed.has(p.slug));
  if (others.length) out.push('', comment('3 > Watches outside a collection'), ...others.map(watch));

  out.push(
    '',
    comment('4. JOURNAL'),
    entry('/journal', '0.6', 'weekly'),
    ...content.articles.map((a) =>
      entry(slugPath('/journal', a.slug), '0.5', 'monthly', { updated: a.updated, images: a.images })
    ),
    '',
    comment('5. BRAND AND GUIDES'),
    ...['/about', '/craftsmanship', '/watch-finder', '/size-guide', '/watch-care', '/faq', '/contact'].map(
      (p) => entry(p, '0.5', 'monthly')
    ),
    '',
    comment('6. POLICIES'),
    ...['/privacy-policy', '/terms'].map((p) => entry(p, '0.3', 'yearly')),
    '',
    '</urlset>',
    ''
  );

  return { xml: out.join('\n'), count };
}

/* -------------------------------- robots.txt ------------------------------ */
const buildRobots = (site: string) => `# VK TIME - robots.txt
# Generated by "npm run seo". Edit scripts/generate-seo.ts, not this file.

User-agent: *
Allow: /

Disallow: /compare
Disallow: /search

Sitemap: ${site}/sitemap.xml
`;

/* ----------------------------------- Run ---------------------------------- */
function main() {
  const site = resolveSiteUrl();
  const { xml, count } = buildSitemap(site, readCatalogue());
  writeFileSync(join(publicDir, 'sitemap.xml'), xml);
  writeFileSync(join(publicDir, 'robots.txt'), buildRobots(site));

  console.log(`SEO files written: ${count} pages for ${site}`);
}

main();
